
# Claude Development Framework
# PreToolUse security scanner for Write and Edit

$ErrorActionPreference = "Stop"

$logPath = Join-Path $env:TEMP "dev-framework-hook.log"

function Write-HookLog {
    param([string]$Message)

    Add-Content -Path $logPath -Value (
        "$(Get-Date -Format o) | $Message"
    )
}

try {
    $inputJson = [Console]::In.ReadToEnd()
    $hookData = $inputJson | ConvertFrom-Json

    $toolName = $hookData.tool_name
    $toolInput = $hookData.tool_input

    Write-HookLog "Invoked: $toolName"

    if ($toolName -notin @("Write", "Edit")) {
        Write-HookLog "Decision: ALLOW (unsupported tool)"
        exit 0
    }

    # Collect content from supported Write/Edit inputs
    $content = @(
        $toolInput.content
        $toolInput.new_string
    ) -join "`n"

    if ([string]::IsNullOrWhiteSpace($content)) {
        Write-HookLog "Decision: ALLOW (empty content)"
        exit 0
    }

    # High-confidence credential patterns
    $patterns = @(
        '-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----',
        '\bAKIA[0-9A-Z]{16}\b',
        '\bgh[pousr]_[A-Za-z0-9]{20,}\b',
        '\bgithub_pat_[A-Za-z0-9_]{20,}\b'
    )

    $finding = $false

    foreach ($pattern in $patterns) {
        if ($content -match $pattern) {
            $finding = $true
            break
        }
    }

    if ($finding) {
        Write-HookLog "Decision: ASK (potential credential detected)"

        @{
            hookSpecificOutput = @{
                hookEventName = "PreToolUse"
                permissionDecision = "ask"
                permissionDecisionReason = "Potential hardcoded credential detected. Verify that no real secret is being committed."
            }
        } | ConvertTo-Json -Depth 5 -Compress

        exit 0
    }

    Write-HookLog "Decision: ALLOW (no matching credential pattern)"
    exit 0
}
catch {
    Write-HookLog "ERROR: $($_.Exception.Message)"

    # Fail open for this development version.
    exit 0
}
