'use strict';

const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

const dbPath = path.join(__dirname, '..', 'data', 'db.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

assert.ok(Array.isArray(db.orders) && db.orders.length > 0, 'data/db.json must contain orders');

for (const order of db.orders) {
  test(`invoice matches saved checkout totals for order #${order.id}`, () => {
    const invoiceFigures = invoice.computeInvoiceFigures(order);
    const checkoutFigures = pricing.computeTotals(order.items, order.coupon || '');
    const savedTotals = {
      subtotal: order.subtotal,
      discount: order.discount,
      tax: order.tax,
      total: order.total
    };

    assert.deepEqual(
      {
        subtotal: invoiceFigures.subtotal,
        discount: invoiceFigures.discount,
        tax: invoiceFigures.tax,
        total: invoiceFigures.total
      },
      savedTotals,
      'invoice calculations should match the persisted order totals'
    );

    assert.deepEqual(
      {
        subtotal: invoiceFigures.subtotal,
        discount: invoiceFigures.discount,
        tax: invoiceFigures.tax,
        cgst: invoiceFigures.cgst,
        sgst: invoiceFigures.sgst,
        total: invoiceFigures.total,
        lines: invoiceFigures.rows.map((row) => ({
          gstPercent: row.gstPercent,
          lineDiscount: row.lineDiscount,
          taxable: row.taxable,
          lineTax: row.lineTax,
          net: row.net
        }))
      },
      {
        subtotal: checkoutFigures.subtotal,
        discount: checkoutFigures.discount,
        tax: checkoutFigures.tax,
        cgst: checkoutFigures.cgst,
        sgst: checkoutFigures.sgst,
        total: checkoutFigures.total,
        lines: checkoutFigures.lines.map((line) => ({
          gstPercent: line.gstPercent,
          lineDiscount: line.discount,
          taxable: line.taxable,
          lineTax: line.tax,
          net: line.net
        }))
      },
      'invoice calculations should match checkout, including each GST line'
    );
  });
}
