'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

const cases = [
  {
    name: 'Order #1001 mixed 5% and 12% slabs without a coupon match checkout',
    order: {
      id: 1001,
      coupon: '',
      items: [
        { name: 'Rice', sku: 'GRN-001', hsn: '1006', gstRate: 5, price: 640, qty: 1 },
        { name: 'Ghee', sku: 'DRY-001', hsn: '0405', gstRate: 12, price: 450, qty: 1 }
      ]
    },
    expectedInvoice: { subtotal: 1090, discount: 0, tax: 86, cgst: 43, sgst: 43, total: 1176, gstPercent: [5, 12] },
    expectedCheckout: { subtotal: 1090, discount: 0, tax: 86, total: 1176 }
  },
  {
    name: 'Order #1002 SAVE10 on an 18% item matches checkout',
    order: {
      id: 1002,
      coupon: 'SAVE10',
      items: [
        { name: 'Packaged tea', sku: 'BEV-001', hsn: '0902', gstRate: 18, price: 140, qty: 5 }
      ]
    },
    expectedInvoice: { subtotal: 700, discount: 70, tax: 113.4, cgst: 56.7, sgst: 56.7, total: 743.4, gstPercent: [18] },
    expectedCheckout: { subtotal: 700, discount: 70, tax: 113.4, total: 743.4 }
  },
  {
    name: 'Order #1004 SAVE10 on ₹2,240 uses checkout cap before GST',
    order: {
      id: 1004,
      coupon: 'SAVE10',
      items: [
        { name: 'Rice', sku: 'GRN-001', hsn: '1006', gstRate: 5, price: 640, qty: 2 },
        { name: 'Ghee', sku: 'DRY-001', hsn: '0405', gstRate: 12, price: 450, qty: 2 },
        { name: 'Spice', sku: 'SPC-001', hsn: '0904', gstRate: 12, price: 60, qty: 1 }
      ]
    },
    expectedInvoice: { subtotal: 2240, discount: 150, tax: 167.2, cgst: 83.6, sgst: 83.6, total: 2257.2, gstPercent: [5, 12, 12] },
    expectedCheckout: { subtotal: 2240, discount: 150, tax: 167.2, total: 2257.2 }
  },
  {
    name: 'Order #1008 all 18% items without a coupon match checkout',
    order: {
      id: 1008,
      coupon: '',
      items: [
        { name: 'Packaged tea', sku: 'BEV-001', hsn: '0902', gstRate: 18, price: 140, qty: 2 },
        { name: 'Coffee', sku: 'BEV-002', hsn: '0901', gstRate: 18, price: 160, qty: 1 }
      ]
    },
    expectedInvoice: { subtotal: 440, discount: 0, tax: 79.2, cgst: 39.6, sgst: 39.6, total: 519.2, gstPercent: [18, 18] },
    expectedCheckout: { subtotal: 440, discount: 0, tax: 79.2, total: 519.2 }
  }
];

for (const scenario of cases) {
  test(scenario.name, () => {
    const invoiceFigures = invoice.computeInvoiceFigures(scenario.order);
    const checkoutFigures = pricing.computeTotals(scenario.order.items, scenario.order.coupon);

    assert.deepEqual(
      {
        subtotal: invoiceFigures.subtotal,
        discount: invoiceFigures.discount,
        tax: invoiceFigures.tax,
        cgst: invoiceFigures.cgst,
        sgst: invoiceFigures.sgst,
        total: invoiceFigures.total,
        gstPercent: invoiceFigures.rows.map((row) => row.gstPercent)
      },
      scenario.expectedInvoice
    );
    assert.deepEqual(
      {
        subtotal: checkoutFigures.subtotal,
        discount: checkoutFigures.discount,
        tax: checkoutFigures.tax,
        total: checkoutFigures.total
      },
      scenario.expectedCheckout
    );
  });
}
test('INVOICE MATCHES CHECKOUT: order #1004 uses the capped discount before GST', () => {
  const scenario = cases[2];
  const savedItems = scenario.order.items.map(function (item) {
    return { name: item.name, sku: item.sku, hsn: item.hsn, price: item.price, qty: item.qty };
  });
  const invoiceFigures = invoice.computeInvoiceFigures({ items: savedItems, coupon: scenario.order.coupon });
  const checkoutFigures = pricing.computeTotals(savedItems, scenario.order.coupon);

  assert.deepEqual(
    {
      subtotal: invoiceFigures.subtotal,
      discount: invoiceFigures.discount,
      tax: invoiceFigures.tax,
      total: invoiceFigures.total,
      gstPercent: invoiceFigures.rows.map((row) => row.gstPercent),
      lineTax: invoiceFigures.rows.map((row) => row.lineTax)
    },
    {
      subtotal: checkoutFigures.subtotal,
      discount: checkoutFigures.discount,
      tax: checkoutFigures.tax,
      total: checkoutFigures.total,
      gstPercent: checkoutFigures.lines.map((line) => line.gstPercent),
      lineTax: checkoutFigures.lines.map((line) => line.tax)
    }
  );
});




