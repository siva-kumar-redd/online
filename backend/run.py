from app import create_app
from app.extensions import db
from sqlalchemy import inspect, text

app = create_app()

SEED_COURSES = [
    {
        "title": "Data Science Masterclass",
        "description": "Build analytics skills with real datasets and Python tools. Master pandas, numpy, matplotlib, and machine learning fundamentals.",
        "instructor": "Dr. John Doe",
        "category": "Data Science",
        "level": "All Levels",
        "price": 999,
        "image_url": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=60",
        "duration": "40 hours",
    },
    {
        "title": "Full Stack Web Development",
        "description": "Create modern web apps with React, Node.js, and databases. Build real projects from scratch and deploy to production.",
        "instructor": "Jane Smith",
        "category": "Full Stack Development",
        "level": "Intermediate",
        "price": 899,
        "image_url": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=60",
        "duration": "60 hours",
    },
    {
        "title": "Machine Learning A-Z",
        "description": "From fundamentals to deployment, learn with project-based training. Covers regression, classification, clustering, and neural nets.",
        "instructor": "Alex Johnson",
        "category": "AI & Machine Learning",
        "level": "Advanced",
        "price": 1199,
        "image_url": "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=900&q=60",
        "duration": "50 hours",
    },
    {
        "title": "UI/UX Design with Figma",
        "description": "Master product design, prototyping, and user testing workflows. Build a portfolio of professional design projects.",
        "instructor": "Emily Davis",
        "category": "UI/UX Design",
        "level": "Beginner",
        "price": 699,
        "image_url": "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=60",
        "duration": "35 hours",
    },
    {
        "title": "Python Programming Complete",
        "description": "Master Python from basics to advanced concepts with real projects. Learn OOP, file handling, APIs, and automation.",
        "instructor": "Michael Brown",
        "category": "Python",
        "level": "All Levels",
        "price": 799,
        "image_url": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=60",
        "duration": "45 hours",
    },
    {
        "title": "Deep Learning with TensorFlow",
        "description": "Build neural networks and deploy ML models at scale. Hands-on with CNNs, RNNs, transformers, and real-world datasets.",
        "instructor": "Sarah Wilson",
        "category": "AI & Machine Learning",
        "level": "Advanced",
        "price": 1299,
        "image_url": "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=900&q=60",
        "duration": "55 hours",
    },
]


def migrate_courses_table():
    """Add new columns to courses table if they don't exist (safe migration)."""
    try:
        inspector = inspect(db.engine)
        if 'courses' not in inspector.get_table_names():
            return  # Table doesn't exist yet, create_all will handle it

        existing_cols = {col['name'] for col in inspector.get_columns('courses')}
        new_cols = {
            'category': 'VARCHAR(128)',
            'level': 'VARCHAR(64)',
            'price': 'FLOAT',
            'image_url': 'VARCHAR(512)',
            'duration': 'VARCHAR(64)',
        }
        for col_name, col_type in new_cols.items():
            if col_name not in existing_cols:
                db.session.execute(text(f'ALTER TABLE courses ADD COLUMN {col_name} {col_type}'))
        db.session.commit()
    except Exception as e:
        db.session.rollback()
        print(f"[migration] Warning: {e}")


def seed_courses():
    """Seed sample courses if the table is empty."""
    from app.models.course import Course
    if Course.query.count() > 0:
        return
    for data in SEED_COURSES:
        course = Course(**data)
        db.session.add(course)
    db.session.commit()
    print(f"[seed] Added {len(SEED_COURSES)} sample courses.")


with app.app_context():
    migrate_courses_table()
    db.create_all()
    seed_courses()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)