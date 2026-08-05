document.addEventListener('DOMContentLoaded', () => {
    if (typeof attendanceData === 'undefined') {
        console.error("Data not loaded!");
        return;
    }

    // Process KPIs
    const totalStaff = attendanceData.length;
    let totalPercent = 0;
    let perfectCount = 0;
    let totalWeekendSwipes = 0;
    
    // For distribution chart
    let distGroups = { '100%': 0, '80-99%': 0, '50-79%': 0, '<50%': 0 };

    // For table injection
    const tbody = document.querySelector('#rosterTable tbody');
    const perfectTbody = document.querySelector('#perfectTable tbody');
    const above80Tbody = document.querySelector('#above80Table tbody');
    let hasPerfect = false;
    let hasAbove80 = false;
    let above80Count = 0;

    attendanceData.forEach((emp, index) => {
        totalPercent += emp.Percent;
        totalWeekendSwipes += emp.WeekendCIN;

        if (emp.Percent === 100) {
            perfectCount++;
            distGroups['100%']++;
            hasPerfect = true;
            
            const pTr = document.createElement('tr');
            pTr.innerHTML = `
                <td>${perfectCount}</td>
                <td><a href="photos/UserPhoto/${emp.Badge}.jpg" target="_blank"><img src="photos/UserPhoto/${emp.Badge}.jpg" onerror="this.onerror=null;this.src=\'data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 24 24\\' fill=\\'%23ccc\\'%3E%3Cpath d=\\'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z\\'/%3E%3C/svg%3E\';" style="width:65px; height:65px; border-radius:50%; object-fit:cover;" cursor:pointer; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.5)'" onmouseout="this.style.transform='scale(1)'"></a></td>
                <td><strong>#${emp.Badge}</strong></td>
                <td>${emp.Name}</td>
                <td>${emp.CIN}</td>
                <td>${emp.COUT}</td>
            `;
            perfectTbody.appendChild(pTr);
        } else if (emp.Percent >= 80) {
            distGroups['80-99%']++;
            hasAbove80 = true;
            above80Count++;
            
            const aTr = document.createElement('tr');
            aTr.innerHTML = `
                <td>${above80Count}</td>
                <td><a href="photos/UserPhoto/${emp.Badge}.jpg" target="_blank"><img src="photos/UserPhoto/${emp.Badge}.jpg" onerror="this.onerror=null;this.src=\'data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 24 24\\' fill=\\'%23ccc\\'%3E%3Cpath d=\\'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z\\'/%3E%3C/svg%3E\';" style="width:65px; height:65px; border-radius:50%; object-fit:cover;" cursor:pointer; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.5)'" onmouseout="this.style.transform='scale(1)'"></a></td>
                <td><strong>#${emp.Badge}</strong></td>
                <td>${emp.Name}</td>
                <td>${emp.CIN}</td>
                <td>${emp.COUT}</td>
                <td><span class="badge-100" style="background-color: rgba(56, 189, 248, 0.2); color: #38bdf8;">${emp.Percent}%</span></td>
            `;
            above80Tbody.appendChild(aTr);
        } else if (emp.Percent >= 50) {
            distGroups['50-79%']++;
        } else {
            distGroups['<50%']++;
        }

        // Add to table
        const tr = document.createElement('tr');
        
        // Badge styling
        let percentHtml = `${emp.Percent}%`;
        if (emp.Percent === 100) {
            percentHtml = `<span class="badge-100">${emp.Percent}%</span>`;
        } else if (emp.Percent < 80) {
            percentHtml = `<span class="badge-warn">${emp.Percent}%</span>`;
        }

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td><a href="photos/UserPhoto/${emp.Badge}.jpg" target="_blank"><img src="photos/UserPhoto/${emp.Badge}.jpg" onerror="this.onerror=null;this.src=\'data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 24 24\\' fill=\\'%23ccc\\'%3E%3Cpath d=\\'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z\\'/%3E%3C/svg%3E\';" style="width:65px; height:65px; border-radius:50%; object-fit:cover;" cursor:pointer; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.5)'" onmouseout="this.style.transform='scale(1)'"></a></td>
                <td><strong>#${emp.Badge}</strong></td>
            <td>${emp.Name}</td>
            <td>${emp.CIN}</td>
            <td>${emp.COUT}</td>
            <td>${emp.WeekendCIN}</td>
            <td>${percentHtml}</td>
        `;
        tbody.appendChild(tr);
    });

    if (!hasPerfect) {
        perfectTbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: var(--text-secondary);">No employees achieved 100% attendance this month.</td></tr>';
    }
    if (!hasAbove80) {
        above80Tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--text-secondary);">No employees achieved 80-99% attendance this month.</td></tr>';
    }

    const avgAtt = totalStaff > 0 ? (totalPercent / totalStaff).toFixed(1) : 0;

    document.getElementById('totalStaff').textContent = totalStaff;
    document.getElementById('avgAttendance').textContent = avgAtt + '%';
    document.getElementById('perfectCount').textContent = perfectCount;
    document.getElementById('weekendSwipes').textContent = totalWeekendSwipes;

    // Charts
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = 'Inter';

    // Chart 1: Distribution
    new Chart(document.getElementById('attendanceDistChart'), {
        type: 'doughnut',
        data: {
            labels: Object.keys(distGroups),
            datasets: [{
                data: Object.values(distGroups),
                backgroundColor: ['#38bdf8', '#818cf8', '#facc15', '#f87171'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'right' }
            }
        }
    });

    // Search functionality for Detailed Attendance Roster
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', function() {
            const filter = this.value.toLowerCase();
            const rows = tbody.getElementsByTagName('tr');
            for (let i = 0; i < rows.length; i++) {
                const badge = rows[i].getElementsByTagName('td')[1].textContent.toLowerCase();
                const name = rows[i].getElementsByTagName('td')[2].textContent.toLowerCase();
                if (badge.indexOf(filter) > -1 || name.indexOf(filter) > -1) {
                    rows[i].style.display = '';
                } else {
                    rows[i].style.display = 'none';
                }
            }
        });
    }
});
