from flask import Flask
from .config import Config
from .extensions import cors, db
from .routes.auth import auth_bp
from .routes.course import course_bp
from .routes.enrollment import enrollment_bp

# Import models so SQLAlchemy knows about them when create_all is called
from .models import user, course, enrollment  # noqa: F401


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    cors.init_app(app)
    db.init_app(app)

    app.register_blueprint(auth_bp)
    app.register_blueprint(course_bp)
    app.register_blueprint(enrollment_bp)

    @app.route("/")
    def health_check():
        return {"status": "ok", "service": "online-course-management"}

    return app
