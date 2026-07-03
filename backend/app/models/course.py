from datetime import datetime, timezone
from app.extensions import db


class Course(db.Model):
    __tablename__ = "courses"

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(256), nullable=False)
    description = db.Column(db.Text, nullable=False)
    instructor = db.Column(db.String(256), nullable=False)
    category = db.Column(db.String(128), nullable=True)
    level = db.Column(db.String(64), nullable=True, default="All Levels")
    price = db.Column(db.Float, nullable=True, default=0)
    image_url = db.Column(db.String(512), nullable=True)
    duration = db.Column(db.String(64), nullable=True)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)

    enrollments = db.relationship("Enrollment", back_populates="course", cascade="all, delete-orphan")

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "description": self.description,
            "instructor": self.instructor,
            "category": self.category,
            "level": self.level or "All Levels",
            "price": self.price or 0,
            "image": self.image_url,
            "duration": self.duration,
            "created_at": self.created_at.isoformat() + "Z",
        }
