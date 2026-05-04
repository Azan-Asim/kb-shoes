const SHEET_NAMES = {
  PRODUCTS: "Products",
  ORDERS: "Orders",
  CUSTOMERS: "Customers",
  CATEGORIES: "Categories",
  REVIEWS: "Reviews",
  NEWSLETTER: "Newsletter Subscribers",
  CONTACT: "Contact Messages",
};

function doGet(e) {
  if (!e || !e.parameter) {
    return jsonResponse_({ success: false, message: "Invalid request" }, 400);
  }
  const action = (e.parameter.action || "").toLowerCase();

  if (action === "getproducts") return jsonResponse_(getProducts_());
  if (action === "getorders") return jsonResponse_(getOrders_());
  if (action === "getcustomers") return jsonResponse_(getCustomers_());

  return jsonResponse_({ success: false, message: "Unknown GET action" }, 400);
}

function doPost(e) {
  try {
    const payload = parseBody_(e);
    const action = (payload.action || "").toLowerCase();

    assertAuthorized_(e, payload);

    if (action === "addproduct") return jsonResponse_(addProduct_(payload));
    if (action === "updateproduct") return jsonResponse_(updateProduct_(payload));
    if (action === "deleteproduct") return jsonResponse_(deleteProduct_(payload.id));
    if (action === "createorder") return jsonResponse_(createOrder_(payload));
    if (action === "updateorderstatus") return jsonResponse_(updateOrderStatus_(payload.orderId, payload.orderStatus));
    if (action === "addnewslettersubscriber") return jsonResponse_(addNewsletterSubscriber_(payload.email));
    if (action === "submitcontactform") return jsonResponse_(submitContactForm_(payload));

    return jsonResponse_({ success: false, message: "Unknown POST action" }, 400);
  } catch (error) {
    const message = String(error.message || error);
    if (message.includes("Unauthorized")) {
      return jsonResponse_({ success: false, message: "Unauthorized: Invalid API key" }, 401);
    }
    return jsonResponse_({ success: false, message: message }, 500);
  }
}

function getProducts_() {
  return sheetToObjects_(SHEET_NAMES.PRODUCTS);
}

function addProduct_(payload) {
  appendObject_(SHEET_NAMES.PRODUCTS, payload, [
    "id",
    "name",
    "category",
    "price",
    "discountPrice",
    "sizes",
    "colors",
    "images",
    "description",
    "stock",
    "featured",
    "trending",
    "createdAt",
  ]);
  return { success: true, data: payload };
}

function updateProduct_(payload) {
  updateRowById_(SHEET_NAMES.PRODUCTS, payload.id, payload, "id");
  return { success: true, data: payload };
}

function deleteProduct_(id) {
  deleteRowById_(SHEET_NAMES.PRODUCTS, id, "id");
  return { success: true, data: { id: id } };
}

function createOrder_(payload) {
  appendObject_(SHEET_NAMES.ORDERS, payload, [
    "orderId",
    "customerName",
    "phone",
    "email",
    "address",
    "city",
    "products",
    "quantity",
    "totalAmount",
    "paymentMethod",
    "orderStatus",
    "createdAt",
  ]);
  ensureCustomer_(payload);
  return { success: true, data: payload };
}

function getOrders_() {
  return sheetToObjects_(SHEET_NAMES.ORDERS);
}

function getCustomers_() {
  return sheetToObjects_(SHEET_NAMES.CUSTOMERS);
}

function updateOrderStatus_(orderId, orderStatus) {
  updateRowById_(SHEET_NAMES.ORDERS, orderId, { orderStatus: orderStatus }, "orderId");
  return { success: true, data: { orderId: orderId, orderStatus: orderStatus } };
}

function addNewsletterSubscriber_(email) {
  appendObject_(SHEET_NAMES.NEWSLETTER, {
    email: email,
    subscribedAt: new Date().toISOString(),
  }, ["email", "subscribedAt"]);
  return { success: true, data: { email: email } };
}

function submitContactForm_(payload) {
  appendObject_(SHEET_NAMES.CONTACT, {
    name: payload.name,
    email: payload.email,
    message: payload.message,
    submittedAt: new Date().toISOString(),
  }, ["name", "email", "message", "submittedAt"]);
  return { success: true, data: payload };
}

function ensureCustomer_(payload) {
  if (!payload.email) return;

  const sheet = sheetByName_(SHEET_NAMES.CUSTOMERS);
  const values = sheet.getDataRange().getValues();
  const headers = values[0] || [];
  const emailIndex = headers.indexOf("email");

  if (emailIndex >= 0) {
    for (var index = 1; index < values.length; index += 1) {
      if (String(values[index][emailIndex]).toLowerCase() === String(payload.email).toLowerCase()) {
        return;
      }
    }
  }

  appendObject_(SHEET_NAMES.CUSTOMERS, {
    customerId: payload.customerId || payload.orderId || Utilities.getUuid(),
    name: payload.customerName || payload.name || "",
    email: payload.email,
    phone: payload.phone || "",
    address: payload.address || "",
    joinedAt: new Date().toISOString(),
  }, ["customerId", "name", "email", "phone", "address", "joinedAt"]);
}

function sheetToObjects_(sheetName) {
  const sheet = sheetByName_(sheetName);
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];

  const headers = values[0];
  return values.slice(1).filter(function (row) {
    return row.some(function (cell) { return cell !== ""; });
  }).map(function (row) {
    const object = {};
    headers.forEach(function (header, index) {
      object[header] = row[index];
    });
    return object;
  });
}

function appendObject_(sheetName, payload, keys) {
  const sheet = sheetByName_(sheetName);
  ensureHeaders_(sheet, keys);
  sheet.appendRow(keys.map(function (key) {
    const value = payload[key];
    if (Array.isArray(value)) return JSON.stringify(value);
    if (typeof value === "object" && value !== null) return JSON.stringify(value);
    return value ?? "";
  }));
}

function updateRowById_(sheetName, id, payload, idField) {
  const sheet = sheetByName_(sheetName);
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) throw new Error("No rows found");

  const headers = values[0];
  const idIndex = headers.indexOf(idField);
  if (idIndex < 0) throw new Error("Missing id column");

  for (var rowIndex = 1; rowIndex < values.length; rowIndex += 1) {
    if (String(values[rowIndex][idIndex]) === String(id)) {
      headers.forEach(function (header, headerIndex) {
        if (payload[header] !== undefined) {
          sheet.getRange(rowIndex + 1, headerIndex + 1).setValue(payload[header]);
        }
      });
      return;
    }
  }

  throw new Error("Row not found");
}

function deleteRowById_(sheetName, id, idField) {
  const sheet = sheetByName_(sheetName);
  const values = sheet.getDataRange().getValues();
  const headers = values[0] || [];
  const idIndex = headers.indexOf(idField);

  for (var rowIndex = 1; rowIndex < values.length; rowIndex += 1) {
    if (String(values[rowIndex][idIndex]) === String(id)) {
      sheet.deleteRow(rowIndex + 1);
      return;
    }
  }

  throw new Error("Row not found");
}

function ensureHeaders_(sheet, headers) {
  const current = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), headers.length)).getValues()[0];
  const hasHeaders = current.some(function (cell) { return cell !== ""; });
  if (!hasHeaders) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
}

function sheetByName_(sheetName) {
  const scriptProperties = PropertiesService.getScriptProperties();
  let spreadsheetId = scriptProperties.getProperty("SPREADSHEET_ID");
  // Fallback to the canonical KB Collection spreadsheet ID if the script property isn't set
  if (!spreadsheetId) {
    spreadsheetId = "1JU_LPqPKXPT-oVdro4IdBwultdq7gqoQOUr3qG8mPv0";
  }

  try {
    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    let sheet = spreadsheet.getSheetByName(sheetName);
    if (!sheet) sheet = spreadsheet.insertSheet(sheetName);
    return sheet;
  } catch (err) {
    throw new Error("Unable to open spreadsheet. Check SPREADSHEET_ID script property or the fallback ID: " + String(err));
  }
}

function parseBody_(e) {
  if (!e || !e.postData || !e.postData.contents) return {};
  try {
    return JSON.parse(e.postData.contents);
  } catch (error) {
    return {};
  }
}

function jsonResponse_(payload, statusCode) {
  const output = ContentService.createTextOutput(JSON.stringify(payload));
  output.setMimeType(ContentService.MimeType.JSON);
  return output;
}

function assertAuthorized_(e, payload) {
  const secret = PropertiesService.getScriptProperties().getProperty("API_KEY") || "3be9a543b698aee884df6b35da84ca7a1503d7f2c1d4ec159b10e1ea55308557";
  if (!secret) {
    return;
  }

  const headerKey = e && e.parameter ? e.parameter.apiKey : null;
  const bodyKey = payload && payload.apiKey ? payload.apiKey : null;
  const providedKey = headerKey || bodyKey;

  if (providedKey !== secret) {
    throw new Error("Unauthorized: Invalid or missing API key");
  }
}