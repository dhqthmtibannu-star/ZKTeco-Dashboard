document.addEventListener('DOMContentLoaded', () => {
    if (typeof deptAttendanceData === 'undefined') {
        console.error("Data not loaded!");
        return;
    }

    // Group by department
    const depts = {};
    deptAttendanceData.forEach(emp => {
        const d = emp.Dept || 'Unknown';
        if (!depts[d]) {
            depts[d] = { staff: 0, totalPercent: 0, totalCin: 0, totalCout: 0 };
        }
        depts[d].staff++;
        depts[d].totalPercent += emp.Percent;
        depts[d].totalCin += emp.CIN;
        depts[d].totalCout += emp.COUT;
    });

    const deptStats = Object.keys(depts).map(d => {
        return {
            name: d,
            staff: depts[d].staff,
            avgPercent: +(depts[d].totalPercent / depts[d].staff).toFixed(1),
            cin: depts[d].totalCin,
            cout: depts[d].totalCout
        };
    }).sort((a,b) => b.avgPercent - a.avgPercent); // sort by best attendance

    // KPIs
    document.getElementById('totalDepts').textContent = deptStats.length;
    if (deptStats.length > 0) {
        document.getElementById('bestDept').textContent = deptStats[0].name + ` (${deptStats[0].avgPercent}%)`;
        
        let largest = deptStats.reduce((max, current) => (current.staff > max.staff ? current : max));
        document.getElementById('largestDept').textContent = largest.name + ` (${largest.staff} staff)`;
    }

    // Table
    const tbody = document.querySelector('#deptRosterTable tbody');
    deptStats.forEach((d, index) => {
        const tr = document.createElement('tr');
        
        let percentHtml = `${d.avgPercent}%`;
        if (d.avgPercent === 100) {
            percentHtml = `<span class="badge-100">${d.avgPercent}%</span>`;
        } else if (d.avgPercent < 80) {
            percentHtml = `<span class="badge-warn">${d.avgPercent}%</span>`;
        } else {
            percentHtml = `<span class="badge-100" style="background-color: rgba(56, 189, 248, 0.2); color: #38bdf8;">${d.avgPercent}%</span>`;
        }

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td><strong>${d.name}</strong></td>
            <td>${d.staff}</td>
            <td>${percentHtml}</td>
            <td>${d.cin}</td>
            <td>${d.cout}</td>
        `;
        tbody.appendChild(tr);
    });

    // Charts
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.font.family = 'Inter';

    new Chart(document.getElementById('deptAvgChart'), {
        type: 'bar',
        data: {
            labels: deptStats.map(d => d.name),
            datasets: [{
                label: 'Avg Attendance %',
                data: deptStats.map(d => d.avgPercent),
                backgroundColor: '#38bdf8'
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true, max: 100, grid: { color: '#334155' } },
                x: { grid: { display: false } }
            }
        }
    });

    const staffSorted = [...deptStats].sort((a,b) => b.staff - a.staff);
    new Chart(document.getElementById('deptCountChart'), {
        type: 'doughnut',
        data: {
            labels: staffSorted.map(d => d.name),
            datasets: [{
                data: staffSorted.map(d => d.staff),
                backgroundColor: ['#38bdf8', '#818cf8', '#facc15', '#f87171', '#c084fc', '#4ade80', '#fb923c'],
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

    // Search functionality for Department Breakdown
    const deptSearchInput = document.getElementById('deptSearchInput');
    if (deptSearchInput) {
        deptSearchInput.addEventListener('keyup', function() {
            const filter = this.value.toLowerCase();
            const rows = tbody.getElementsByTagName('tr');
            for (let i = 0; i < rows.length; i++) {
                const deptName = rows[i].getElementsByTagName('td')[1].textContent.toLowerCase();
                if (deptName.indexOf(filter) > -1) {
                    rows[i].style.display = '';
                } else {
                    rows[i].style.display = 'none';
                }
            }
        });
    }
});
