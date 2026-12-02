'use strict'

module.exports = async (event, context) => {
  try {
    const order = typeof event.body === 'string' ? JSON.parse(event.body || '{}') : (event.body || {})

    // Validate the order
    if (!Array.isArray(order.items) || order.items.length === 0) {
      return context
        .status(400)
        .succeed({ error: 'Order must contain at least one item' })
    }

    let totalItems = 0
    let totalAmount = 0

    for (const item of order.items) {
      const quantity = Number(item.quantity)
      const price = Number(item.price)

      if (
        !Number.isInteger(quantity) ||
        quantity <= 0 ||
        !Number.isFinite(price) ||
        price < 0
      ) {
        return context
          .status(400)
          .succeed({ error: 'Invalid item quantity or price' })
      }

      totalItems += quantity
      totalAmount += quantity * price
    }

    const result = {
      orderSummary: {
        totalItems,
        totalAmount: Number(totalAmount.toFixed(2)),
        currency: 'EGP',
        status: 'Summary calculated successfully'
      }
    }

    return context
      .status(200)
      .succeed(result)

  } catch (error) {
    return context
      .status(400)
      .succeed({ error: 'Invalid JSON request' })
  }
}
