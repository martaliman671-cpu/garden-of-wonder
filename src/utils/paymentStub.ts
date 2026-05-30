export async function simulatePayment() {
  await new Promise((resolve) => setTimeout(resolve, 800));
  const id = `GOW-${Math.floor(100000 + Math.random() * 900000)}`;
  return { id };
}

