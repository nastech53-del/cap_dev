const cds = require('@sap/cds');
const ExcelJS = require('exceljs');
const path = require('path');

module.exports = (srv) => {

  srv.on('loadFromExcel', async (req) => {
    const filePath = path.join(__dirname, '../db/data/employees.xlsx');
    
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    
    const worksheet = workbook.worksheets[0];
    const data = [];
    
    // Get headers from first row
    const headers = [];
    worksheet.getRow(1).eachCell((cell, colNum) => {
      headers[colNum] = cell.value;
    });
    
    // Get data rows
    worksheet.eachRow((row, rowNum) => {
      if (rowNum === 1) return; // Skip header
      
      const record = {};
      row.eachCell((cell, colNum) => {
        record[headers[colNum]] = cell.value;
      });
      data.push(record);
    });
    
    // Insert into database
    const { Employees } = cds.entities;
    await DELETE.from(Employees);
    await INSERT.into(Employees).entries(data);
    
    return `Loaded ${data.length} records from Excel`;
  });

}