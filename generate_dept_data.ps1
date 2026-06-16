$conn = New-Object -ComObject ADODB.Connection
try {
    $conn.Open("Provider=Microsoft.ACE.OLEDB.12.0;Data Source=g:\ZKTeco\att2000.mdb;")
} catch {
    $conn.Open("Provider=Microsoft.Jet.OLEDB.4.0;Data Source=g:\ZKTeco\att2000.mdb;")
}

# Load Departments
$depts = @{}
$rsDept = $conn.Execute("SELECT DEPTID, DEPTNAME FROM DEPARTMENTS")
while (-not $rsDept.EOF) {
    $depts[$rsDept.Fields.Item("DEPTID").Value] = $rsDept.Fields.Item("DEPTNAME").Value
    $rsDept.MoveNext()
}

$users = @{}
$rsUsers = $conn.Execute("SELECT USERID, Badgenumber, Name, DEFAULTDEPTID FROM USERINFO")
while (-not $rsUsers.EOF) {
    $uid = $rsUsers.Fields.Item("USERID").Value
    $badge = $rsUsers.Fields.Item("Badgenumber").Value
    $name = $rsUsers.Fields.Item("Name").Value
    $deptid = $rsUsers.Fields.Item("DEFAULTDEPTID").Value
    $deptName = if ($depts.ContainsKey($deptid)) { $depts[$deptid] } else { "Unknown" }
    
    $users[$uid] = @{ Badge = $badge; Name = $name; Dept = $deptName }
    $rsUsers.MoveNext()
}

$rsCheck = $conn.Execute("SELECT USERID, CHECKTIME, CHECKTYPE FROM CHECKINOUT WHERE CHECKTIME >= #5/1/2026# AND CHECKTIME < #6/1/2026#")
$data = @{}
while (-not $rsCheck.EOF) {
    $uid = $rsCheck.Fields.Item("USERID").Value
    $dt = [datetime]$rsCheck.Fields.Item("CHECKTIME").Value
    $type = $rsCheck.Fields.Item("CHECKTYPE").Value
    
    if (-not $data.ContainsKey($uid)) {
        $data[$uid] = [System.Collections.ArrayList]::new()
    }
    
    $cType = "C/In"
    if ($type -eq "O" -or $type -eq "1") { $cType = "C/Out" }
    elseif ($type -eq "I" -or $type -eq "0") { $cType = "C/In" }
    elseif ([string]::IsNullOrWhiteSpace($type)) { $cType = "" }
    else { $cType = $type }
    
    [void]$data[$uid].Add(@{ Time = $dt; Type = $cType })
    $rsCheck.MoveNext()
}
$conn.Close()

$expectedDays = 17
$results = [System.Collections.ArrayList]::new()

foreach ($uid in $users.Keys) {
    $records = if ($data.ContainsKey($uid)) { $data[$uid] } else { @() }
    
    $daysSet = @{}
    $cinCount = 0
    $coutCount = 0
    $weekendCinCount = 0
    
    foreach ($rec in $records) {
        if ($rec.Type -eq "C/In") { 
            $cinCount++ 
            
            $isWeekday = ($rec.Time.DayOfWeek -ne [System.DayOfWeek]::Saturday) -and ($rec.Time.DayOfWeek -ne [System.DayOfWeek]::Sunday)
            $isEid = ($rec.Time.Year -eq 2026) -and ($rec.Time.Month -eq 5) -and ($rec.Time.Day -ge 26) -and ($rec.Time.Day -le 29)
            
            if ($isWeekday -and -not $isEid) {
                $daysSet[$rec.Time.ToString("yyyy-MM-dd")] = 1
            }
            if (-not $isWeekday) {
                $weekendCinCount++
            }
        }
        if ($rec.Type -eq "C/Out") { $coutCount++ }
    }
    
    $present = $daysSet.Count
    $rawPercent = ($present / $expectedDays) * 100
    $percent = [Math]::Round($rawPercent, 0)
    
    $obj = @{
        UID = $uid
        Badge = $users[$uid].Badge
        Name = $users[$uid].Name
        Dept = $users[$uid].Dept
        CIN = $cinCount
        COUT = $coutCount
        WeekendCIN = $weekendCinCount
        PresentDays = $present
        Percent = $percent
    }
    [void]$results.Add($obj)
}

$sortedResults = $results | Sort-Object { 
    $val=0; if([int]::TryParse($_.Badge,[ref]$val)){$val}else{999999} 
}

$json = $sortedResults | ConvertTo-Json -Depth 5
Set-Content -Path "g:\ZKTeco\Dashboard\dept_data.js" -Value "const deptAttendanceData = $json;" -Encoding UTF8
Write-Output "Department dashboard data generated."
