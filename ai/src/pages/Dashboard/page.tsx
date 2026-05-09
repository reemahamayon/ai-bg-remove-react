import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import HeroSection from "../../components/HeroSection/page";
import SectionHeader from "../../components/SectionHeader/page";
import StatCard from "../../components/StatCard/page";

export default function Dashboard() {
  const barRef = useRef<HTMLCanvasElement>(null);
  const donutRef = useRef<HTMLCanvasElement>(null);
  const lineRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let barChart: any = null;
    let donutChart: any = null;
    let lineChart: any = null;

    const yellow = "#F9E94E";
    const gold = "#D4A017";
    const cream = "#FDE68A";
    const light = "#FFF8C2";
    const muted = "#7A7A9D";

    import("chart.js/auto").then((module) => {
      const Chart = module.default;

      if (barRef.current) {
        barChart = new Chart(barRef.current, {
          type: "bar",
          data: {
            labels: ["Digital", "Software", "Service", "Hardware", "Add-ons"],
            datasets: [{
              label: "Stock Quantity",
              data: [500, 352, 208, 94, 94],
              backgroundColor: [yellow, gold, cream, light, muted],
              borderRadius: 6,
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: { beginAtZero: true },
              x: { grid: { display: false } },
            },
          },
        });
      }

      if (donutRef.current) {
        donutChart = new Chart(donutRef.current, {
          type: "doughnut",
          data: {
            labels: ["In Stock", "Low Stock", "Out of Stock"],
            datasets: [{
              data: [980, 198, 70],
              backgroundColor: [yellow, gold, "#ef4444"],
              borderWidth: 2,
              borderColor: "#fff",
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "65%",
            plugins: {
              legend: { position: "bottom", labels: { padding: 12 } },
            },
          },
        });
      }

      if (lineRef.current) {
        lineChart = new Chart(lineRef.current, {
          type: "line",
          data: {
            labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
            datasets: [
              {
                label: "Stock Added",
                data: [120,180,90,210,160,240,200,310,270,190,350,290],
                borderColor: yellow,
                backgroundColor: "rgba(249,233,78,0.15)",
                fill: true,
                tension: 0.4,
                pointBackgroundColor: gold,
                pointRadius: 4,
              },
              {
                label: "Stock Removed",
                data: [60,90,45,130,80,150,110,180,140,100,200,160],
                borderColor: muted,
                backgroundColor: "rgba(122,122,157,0.08)",
                fill: true,
                tension: 0.4,
                pointBackgroundColor: muted,
                pointRadius: 4,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: "top", labels: { padding: 12 } } },
            scales: {
              y: { beginAtZero: true },
              x: { grid: { display: false } },
            },
          },
        });
      }
    });

    return () => {
      barChart?.destroy();
      donutChart?.destroy();
      lineChart?.destroy();
    };
  }, []);

  return (
    <>
      <HeroSection
        tag="📊 Stock Management"
        title="Dashboard"
        subtitle="Manage your inventory, track stock levels, and view analytics."
      />

      <div className="dashboard-wrapper">
        <aside className="dashboard-sidebar">
          <div className="sidebar-profile">
            <div className="avatar-circle">👤</div>
            <div className="profile-info">
              <h4>My Account</h4>
              <span className="section-tag">Pro Plan</span>
            </div>
          </div>

          <nav className="sidebar-nav">
            <a href="#overview" className="sidebar-link active-link">🏠 Overview</a>
            <a href="#stock-section" className="sidebar-link">📦 View Stock</a>
            <a href="#insert-section" className="sidebar-link">➕ Add Stock</a>
            <a href="#update-section" className="sidebar-link">✏️ Update Stock</a>
            <a href="#delete-section" className="sidebar-link">🗑️ Delete Stock</a>
            <a href="#analytics-section" className="sidebar-link">📊 Analytics</a>
            <Link to="/pricing" className="sidebar-link">💳 Billing</Link>
            <Link to="/contact" className="sidebar-link">💬 Support</Link>
          </nav>

          <button className="sidebar-logout">🚪 Logout</button>
        </aside>

        <main className="dashboard-main">

          <section id="overview" className="dash-section">
            <SectionHeader tag="Overview" title="Stock Summary" />
            <div className="stats-row">
              <StatCard icon="📦" value="1,248" label="Total Items In Stock" />
              <StatCard icon="⚠️" value="198" label="Low Stock" />
              <StatCard icon="❌" value="70" label="Out Of Stock" />
              <StatCard icon="🖼️" value="3,540" label="Images Processed" />
              <StatCard icon="💰" value="$1,200" label="Revenue" />
            </div>
          </section>

          <section className="dash-section">
            <SectionHeader tag="Quick Actions" title="Manage Your Stock" />
            <div className="card-container" id="stock-section">
              <div className="card" id="insert-section">
                <h3>📋 View All Stock</h3>
                <p>Browse the complete inventory with search, filters and sorting.</p>
                <a href="#stock-table-section">View Stock →</a>
              </div>
              <div className="card">
                <h3>➕ Add New Stock</h3>
                <p>Add new products or services into the inventory database.</p>
                <a href="#">Add Item →</a>
              </div>
              <div className="card" id="update-section">
                <h3>✏️ Update Stock</h3>
                <p>Update stock quantity, prices or product information easily.</p>
                <a href="#">Update Item →</a>
              </div>
              <div className="card" id="delete-section">
                <h3>🗑️ Delete Stock</h3>
                <p>Permanently remove unwanted inventory records from database.</p>
                <a href="#">Delete Item →</a>
              </div>
            </div>
          </section>

          <section className="dash-section" id="stock-table-section">
            <SectionHeader tag="Records" title="Stock Overview" />
            <div className="table-toolbar">
              <input
                type="text"
                className="search-input"
                placeholder="🔍 Search stock..."
              />
              <select className="filter-select">
                <option>All Status</option>
                <option>In Stock</option>
                <option>Low Stock</option>
                <option>Out Of Stock</option>
              </select>
            </div>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>#001</td>
                    <td>Background Pack A</td>
                    <td>Digital</td>
                    <td>500</td>
                    <td>$9.99</td>
                    <td><span className="badge badge-success">In Stock</span></td>
                    <td>
                      <button className="tiny-button">Edit</button>
                      <button className="tiny-button border-button">Delete</button>
                    </td>
                  </tr>
                  <tr>
                    <td>#002</td>
                    <td>Pro License Pack</td>
                    <td>Software</td>
                    <td>12</td>
                    <td>$49.99</td>
                    <td><span className="badge badge-warning">Low Stock</span></td>
                    <td>
                      <button className="tiny-button">Edit</button>
                      <button className="tiny-button border-button">Delete</button>
                    </td>
                  </tr>
                  <tr>
                    <td>#003</td>
                    <td>API Credits Bundle</td>
                    <td>Service</td>
                    <td>0</td>
                    <td>$19.99</td>
                    <td><span className="badge badge-error">Out Of Stock</span></td>
                    <td>
                      <button className="tiny-button">Edit</button>
                      <button className="tiny-button border-button">Delete</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="analytics-section" className="dash-section">
            <SectionHeader tag="Analytics" title="Graphical Stock View" />
            <div className="charts-row">
              <div className="chart-card">
                <h3>📊 Stock By Category</h3>
                <canvas ref={barRef}></canvas>
              </div>
              <div className="chart-card">
                <h3>🍩 Stock Status</h3>
                <canvas ref={donutRef}></canvas>
              </div>
            </div>
            <div className="chart-card">
              <h3>📈 Monthly Stock Trend</h3>
              <canvas ref={lineRef}></canvas>
            </div>
          </section>

          <section className="dash-section">
            <SectionHeader tag="History" title="Recent Activity" />
            <div className="activity-list">
              <div className="activity-item">
                <span className="activity-dot dot-green"></span>
                <div className="activity-info">
                  <p>New stock inserted — <strong>Background Pack B</strong></p>
                  <span className="activity-time">Today, 10:32 AM</span>
                </div>
              </div>
              <div className="activity-item">
                <span className="activity-dot dot-yellow"></span>
                <div className="activity-info">
                  <p>Stock updated — <strong>Pro License Pack</strong></p>
                  <span className="activity-time">Today, 09:15 AM</span>
                </div>
              </div>
              <div className="activity-item">
                <span className="activity-dot dot-red"></span>
                <div className="activity-info">
                  <p>Stock deleted — <strong>Legacy Pack v1</strong></p>
                  <span className="activity-time">Yesterday, 04:50 PM</span>
                </div>
              </div>
            </div>
          </section>

        </main>
      </div>
    </>
  );
}