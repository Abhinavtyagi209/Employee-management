import React from 'react'

const RefundPolicy = () => {
  return (
    <section className="p-8 max-w-4xl mx-auto">
      <h1 className="text-5xl font-bold mb-4">Cancellation & Refund Policy</h1>
      <p className="mb-2">
        <strong>Last updated on Aug 13, 2025</strong>
      </p>
      <p className="mb-4">
        StackCart believes in helping its customers as far as possible, and has therefore a liberal cancellation policy. Under this policy:
      </p>
      <ul className="list-disc list-inside mb-4 space-y-2">
        <li>Cancellations will be considered only if the request is made within 7 days of placing the order.</li>
        <li>In case of any Refunds approved by StackCart, it'll take 3-5 days for the refund to be credited to the end customer.</li>
      </ul>
    </section>
  )
}

export default RefundPolicy