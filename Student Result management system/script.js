document.addEventListener('DOMContentLoaded', () => {
    const resultForm = document.getElementById('resultForm');
    const resultsTableBody = document.querySelector('#resultsTable tbody');
    const searchInput = document.getElementById('searchInput');

    // Handle form submission
    resultForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get and validate input values
        const studentName = document.getElementById('studentName').value;
        const rollNo = document.getElementById('rollNo').value;
        
        const subjects = {
            toa: parseInt(document.getElementById('toaMarks').value),
            se: parseInt(document.getElementById('seMarks').value),
            we: parseInt(document.getElementById('weMarks').value),
            pp: parseInt(document.getElementById('ppMarks').value),
            tpl: parseInt(document.getElementById('tplMarks').value),
            os: parseInt(document.getElementById('osMarks').value),
        };

        const totalMarks = Object.values(subjects).reduce((sum, mark) => sum + mark, 0);
        const numberOfSubjects = Object.keys(subjects).length;
        const average = totalMarks / numberOfSubjects;
        const status = average >= 40 ? 'Pass' : 'Fail';

        addStudentRow(rollNo, studentName, subjects, totalMarks, average, status);

        resultForm.reset();
    });

    // Handle search input
    searchInput.addEventListener('keyup', () => {
        const searchTerm = searchInput.value.toLowerCase();
        const rows = resultsTableBody.getElementsByTagName('tr');

        for (let i = 0; i < rows.length; i++) {
            const row = rows[i];
            const cells = row.getElementsByTagName('td');
            const rollNoCell = cells[0].textContent.toLowerCase();
            const nameCell = cells[1].textContent.toLowerCase();

            if (rollNoCell.includes(searchTerm) || nameCell.includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        }
    });






    // Function to add a new row to the table
    function addStudentRow(rollNo, name, subjects, total, average, status) {
        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td data-label="Roll Number">${rollNo}</td>
            <td data-label="Name">${name}</td>
            <td data-label="ToA">${subjects.toa}</td>
            <td data-label="SE">${subjects.se}</td>
            <td data-label="WE">${subjects.we}</td>
            <td data-label="PP">${subjects.pp}</td>
            <td data-label="TPL">${subjects.tpl}</td>
            <td data-label="OS">${subjects.os}</td>
            <td data-label="Total">${total}</td>
            <td data-label="Average">${average.toFixed(2)}</td>
            <td data-label="Status" class="${status.toLowerCase()}">${status}</td>
            <td data-label="Actions">
                <button class="delete-btn" aria-label="Delete result for ${name}">Delete</button>
            </td>
        `;

        const deleteButton = newRow.querySelector('.delete-btn');
        deleteButton.addEventListener('click', () => {
            newRow.remove();
        });

        resultsTableBody.appendChild(newRow);
    }
});





