const firstNames = [
  "Alice","Bob","Claire","David","Emma","François","Julie","Lucas","Marie","Nicolas",
  "Olivier","Paul","Quentin","Sophie","Thomas","Victor","Camille","Laura","Antoine","Manon"
]

const lastNames = [
  "Martin","Bernard","Dubois","Thomas","Robert","Richard","Petit","Durand","Leroy","Moreau"
]

db.customer.insertMany(
  Array.from({ length: 100 }, (_, i) => {
    const fn = firstNames[Math.floor(Math.random() * firstNames.length)]
    const ln = lastNames[Math.floor(Math.random() * lastNames.length)]
    return {
      _id: i +1,
      customerId: i + 1,
      name: `${fn} ${ln}`,
      contact: `${fn.toLowerCase()}.${ln.toLowerCase()}${i}@mail.com`,
      address: `${Math.floor(Math.random() * 180) + 1} rue de la République, ${75000 + (i % 20)} Paris`
    }
  })
)

const employee = [
  "Alice Dupont","Bruno Lambert","Claire Morel","David Garnier","Emma Lefèvre",
  "Franck Perrin","Julie Rousseau","Lucas Fontaine","Marie Chevalier","Nicolas Henry"
]

db.employee.insertMany(
  employee.map((name, i) => ({
    _id: i +1,
    employeeId: i + 1,
    name,
    email: `${name.split(" ")[0].toLowerCase()}@company.com`
  }))
)

const productCatalog = [
  { category: "Keyboard", priceMin: 30, priceMax: 120 },
  { category: "Mouse", priceMin: 15, priceMax: 80 },
  { category: "Screen", priceMin: 150, priceMax: 400 },
  { category: "Headset", priceMin: 40, priceMax: 200 },
  { category: "USB Cable", priceMin: 5, priceMax: 20 },
  { category: "Webcam", priceMin: 50, priceMax: 150 }
]

db.product.insertMany(
  Array.from({ length: 50 }, (_, i) => {
    const cat = productCatalog[i % productCatalog.length]
    return {
      _id: i + 1,
      productId: i + 1,
      name: `${cat.category} ${i + 1}`,
      category: cat.category,
      unitPrice: Number(
        (Math.random() * (cat.priceMax - cat.priceMin) + cat.priceMin).toFixed(2)
      )
    }
  })
)

db.order.insertMany(
  Array.from({ length: 100 }, (_, i) => ({
    _id: i + 1,
    orderId: i + 1,
    customerId: Math.floor(Math.random() * 100) + 1,
    employeeId: Math.floor(Math.random() * 10) + 1,
    orderDate: new Date(
      2025,
      Math.floor(Math.random() * 6),   // Janvier à Juin
      Math.floor(Math.random() * 28) + 1
    )
  }))
)

const product = db.product.find().toArray()
let orderDetails = []

for (let orderId = 1; orderId <= 100; orderId++) {
  const nbproduct = Math.floor(Math.random() * 3) + 2
  const selectedproduct = [...product]
    .sort(() => 0.5 - Math.random())
    .slice(0, nbproduct)

  selectedproduct.forEach(p => {
    orderDetails.push({
      orderDetailId: orderDetails.length + 1,
      orderId,
      productId: p.productId,
      quantity: Math.random() < 0.7 ? 1 : Math.floor(Math.random() * 3) + 2,
      unitPrice: p.unitPrice
    })
  })
}

db.order_detail.insertMany(orderDetails)

