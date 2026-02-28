// --- GOOGLE APPS SCRIPT CODE ---
// VERSI STABIL (ERROR PROOF)
// Copy code ini ke Google Apps Script Editor

const ADMIN_ACCESS_CODE = "888888"; 

function doGet(e) {
  return handleRequest(e);
}

function doPost(e) {
  return handleRequest(e);
}

function handleRequest(e) {
  // 1. Setup Parameters
  let params = e.parameter || {};
  
  if (e.postData && e.postData.contents) {
    try {
      const jsonBody = JSON.parse(e.postData.contents);
      params = { ...params, ...jsonBody };
    } catch (err) {
      // Abaikan ralat parsing body, guna params url sahaja
    }
  }

  const action = params.action;
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  try {
    // === READ (GET LEADS) ===
    if (action === 'read') {
      // Authentication Check
      if (params.auth !== ADMIN_ACCESS_CODE) {
        return createJSONOutput({ status: 'error', message: 'Unauthorized Access' });
      }

      const rows = sheet.getDataRange().getValues();
      
      // Jika hanya header atau kosong
      if (rows.length <= 1) {
         return createJSONOutput({ status: 'success', data: [] });
      }

      // Map data dengan Try-Catch per row supaya 1 data rosak tidak merosakkan semua
      const data = rows.slice(1).map(row => {
        try {
          // Row Structure: 
          // 0: id, 1: name, 2: phone, 3: json_quotation, 4: date, 5: status
          
          let dateVal = row[4];
          let timestamp = 0;
          
          // Handle Date parsing
          if (dateVal instanceof Date) {
            timestamp = dateVal.getTime();
          } else if (!isNaN(dateVal)) {
            timestamp = Number(dateVal);
          } else {
            timestamp = Date.now(); // Fallback
          }

          // Handle JSON parsing untuk quotation
          let quoteData = {};
          try {
             quoteData = row[3] ? JSON.parse(row[3]) : {};
          } catch (e) {
             quoteData = { title: "Error Data", summary: "Data corrupted", total: 0 };
          }

          // FIX: Force name dan phone jadi String untuk elak error .replace is not a function
          return {
            id: row[0],
            customer: {
              name: String(row[1] || "Unknown"),
              phone: String(row[2] || "-")
            },
            quotation: quoteData,
            createdAt: timestamp,
            status: row[5] || "new"
          };
        } catch (innerErr) {
          return null; // Skip baris yang rosak teruk
        }
      })
      .filter(item => item !== null && item.id); // Buang null dan baris kosong

      // Sort latest first
      data.sort((a, b) => b.createdAt - a.createdAt);

      return createJSONOutput({ status: 'success', data: data });
    }

    // === CREATE (NEW LEAD) ===
    if (action === 'create') {
      const lead = params.data;
      if (!lead) return createJSONOutput({ status: 'error', message: 'No data provided' });
      
      // Pastikan semua field wujud sebelum save
      sheet.appendRow([
        lead.id ||  Utilities.getUuid(),
        lead.customer?.name || "",
        // Force phone to string with ' to preserve leading zeros in Sheets if needed
        "'" + (lead.customer?.phone || ""),
        JSON.stringify(lead.quotation || {}),
        lead.createdAt || Date.now(),
        lead.status || "new"
      ]);

      return createJSONOutput({ status: 'success' });
    }

    // === UPDATE (CHANGE STATUS) ===
    if (action === 'update') {
      if (params.auth !== ADMIN_ACCESS_CODE) {
        return createJSONOutput({ status: 'error', message: 'Unauthorized' });
      }

      const idToFind = params.id;
      const newStatus = params.status;
      const data = sheet.getDataRange().getValues();
      
      let found = false;
      for (let i = 1; i < data.length; i++) {
        if (data[i][0] == idToFind) {
          // Column F (Index 6) adalah status
          sheet.getRange(i + 1, 6).setValue(newStatus);
          found = true;
          break;
        }
      }
      
      if (found) {
        return createJSONOutput({ status: 'success' });
      } else {
        return createJSONOutput({ status: 'error', message: 'ID not found' });
      }
    }

    return createJSONOutput({ status: 'error', message: 'Invalid Action: ' + action });

  } catch (err) {
    // Tangkap error global script
    return createJSONOutput({ status: 'error', message: "Server Error: " + err.toString() });
  }
}

function createJSONOutput(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}