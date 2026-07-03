from flask import Blueprint, request, jsonify
from app.extensions import db
from app.models.course import Course

course_bp = Blueprint("course", __name__, url_prefix="/api")


@course_bp.route("/courses", methods=["GET"])
def list_courses():
    courses = Course.query.all()
    return jsonify([course.to_dict() for course in courses]), 200


@course_bp.route("/courses/<int:course_id>", methods=["GET"])
def get_course(course_id):
    course = db.session.get(Course, course_id)

    if not course:
        return jsonify({"error": "Course not found"}), 404

    return jsonify(course.to_dict()), 200


@course_bp.route("/courses", methods=["POST"])
def create_course():
    data = request.get_json(silent=True) or {}

    title = data.get("title")
    description = data.get("description")
    instructor = data.get("instructor")

    if not title or not description or not instructor:
        return jsonify({"error": "Missing required course fields"}), 400

    course = Course(
        title=title,
        description=description,
        instructor=instructor,
        category=data.get("category"),
        level=data.get("level", "All Levels"),
        price=data.get("price", 0),
        image_url=data.get("image_url"),
        duration=data.get("duration"),
    )

    db.session.add(course)
    db.session.commit()

    return jsonify({
        "message": "Course created",
        "course": course.to_dict()
    }), 201


@course_bp.route("/courses/<int:course_id>", methods=["PUT"])
def update_course(course_id):
    course = db.session.get(Course, course_id)

    if not course:
        return jsonify({"error": "Course not found"}), 404

    data = request.get_json(silent=True) or {}

    course.title = data.get("title", course.title)
    course.description = data.get("description", course.description)
    course.instructor = data.get("instructor", course.instructor)
    course.category = data.get("category", course.category)
    course.level = data.get("level", course.level)
    course.price = data.get("price", course.price)
    course.image_url = data.get("image_url", course.image_url)
    course.duration = data.get("duration", course.duration)

    db.session.commit()

    return jsonify({
        "message": "Course updated",
        "course": course.to_dict()
    }), 200


@course_bp.route("/courses/<int:course_id>", methods=["DELETE"])
def delete_course(course_id):
    course = db.session.get(Course, course_id)

    if not course:
        return jsonify({"error": "Course not found"}), 404

    db.session.delete(course)
    db.session.commit()

    return jsonify({"message": "Course deleted"}), 200