

function doDom() {
    console.log("doDom method Called");

    fetch("content.json")
        .then(response => response.json())
        .then(data => {
            console.log("Data fetched successfully:", data);

            let table = document.createElement("table");
            let headerRow = document.createElement("tr");
            let headers = data.headers.length;
            data.headers.forEach(headerText => {
                console.log("table created");
                let header = document.createElement("th");
                header.textContent = headerText;
                headerRow.appendChild(header);
            });
            table.appendChild(headerRow);
            document.body.appendChild(table);

            data.rows.forEach(rowData => {
                console.log("Row data:", rowData);
                console.log(rowData.Client[0].value);
                console.log(rowData.Client[0].style);
                let row = document.createElement("tr");
                let cells = [rowData.Client[0], rowData.Product[0], rowData.Date[0], rowData.Amount[0], rowData.Commission[0], rowData.Status[0]];
                cells.forEach(cellData => {
                    let cell = document.createElement("td");
                    cell.textContent = cellData.value;
                    row.appendChild(cell);
                    cellData.style.forEach(style => {
                        for (let property in style) {
                            cell.style[property] = style[property];
                        }
                    });
                });
                table.appendChild(row);
            })

        })
        .catch(error => {
            console.error("Error fetching data:", error);
        });
}

function doJson() {
    console.log("doJson method Called");

    let table = document.querySelector("table");

    let headers = [];
    table.querySelectorAll("th").forEach(th => {
        headers.push(th.textContent);
    });

    let rows = [];
    table.querySelectorAll("tr").forEach((tr, index) => {
        if (index === 0) return;
        let rowObj = {};
        tr.querySelectorAll("td").forEach((td, i) => {
            let style = [];
            for (let j = 0; j < td.style.length; j++) {
                let prop = td.style[j];
                style.push({ [prop]: td.style.getPropertyValue(prop) });
            }
            rowObj[headers[i]] = [{ value: td.textContent, style: style }];
        });
        rows.push(rowObj);
    });

    let jsonData = { headers: headers, rows: rows };
    let jsonOutput = document.getElementById("jsonOutput");
    jsonOutput.style.display = "block";
    jsonOutput.textContent = JSON.stringify(jsonData, null, 4);
    console.log(jsonData);
}