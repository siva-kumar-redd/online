function DashboardStatCard({ icon, label, value }) {
  return (
    <div className="col-md-4">
      <div className="stat-card p-4 rounded-4 shadow-sm h-100 bg-white">
        <div className="d-flex align-items-center gap-3 mb-3 text-primary">
          <div className="stat-icon rounded-circle bg-primary bg-opacity-15 text-primary p-3">
            {icon}
          </div>
          <div>
            <p className="text-uppercase text-secondary small mb-1">{label}</p>
            <h3 className="mb-0">{value}</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardStatCard;
