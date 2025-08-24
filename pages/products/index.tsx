import Link from "next/link";

const products = [
  { id: 1, name: "Laptop", price: "₹50,000", image: "https://images.unsplash.com/photo-1651241680016-cc9e407e7dc3?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXBwbGUlMjBsYXB0b3B8ZW58MHx8MHx8fDA%3D" },
  { id: 2, name: "Phone", price: "₹20,000", image: "https://cdn.mos.cms.futurecdn.net/hf2CQvHr9KNtKuUSDkeQVH.jpg" },
  { id: 3, name: "Headphones", price: "₹3,000", image: "https://media.tatacroma.com/Croma%20Assets/Communication/Headphones%20and%20Earphones/Images/239032_0_ogo1io.png" },
];

export default function Products() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Products</h1>
      <div className="row">
        {products.map((p) => (
          <div key={p.id} className="col-md-4 mb-4">
            <div className="card shadow-sm">
              <img src={p.image} className="card-img-top" alt={p.name} style={{
                  height: p.name === "Laptop" ? "408px" : "auto", // 👈 reduce Laptop image height
                  objectFit: "cover",
                }} />
              <div className="card-body text-center">
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text">{p.price}</p>
                <Link href={`/products/${p.id}`} className="btn btn-success">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
