from flask import Blueprint, request, jsonify

from app.extensions import db
from app.models.enrollment import Enrollment
from app.models.user import User
from app.models.course import Course

enrollment_bp = Blueprint("enrollment", __name__, url_prefix="/api")


@enrollment_bp.route("/enroll", methods=["POST"])
def create_enrollment():
    data = request.get_json(silent=True) or {}

    user_id = data.get("user_id")
    course_id = data.get("course_id")

    if not user_id or not course_id:
        return jsonify({"error": "Missing user_id or course_id"}), 400

    user = db.session.get(User, user_id)
    course = db.session.get(Course, course_id)

    if not user:
        return jsonify({"error": "User not found"}), 404

    if not course:
        return jsonify({"error": "Course not found"}), 404

    existing = Enrollment.query.filter_by(
        user_id=user_id,
        course_id=course_id
    ).first()

    if existing:
        return jsonify({"error": "Already enrolled"}), 409

    enrollment = Enrollment(
        user_id=user_id,
        course_id=course_id
    )

    db.session.add(enrollment)
    db.session.commit()

    return jsonify({
        "message": "Enrollment successful",
        "enrollment": enrollment.to_dict()
    }), 201


@enrollment_bp.route("/enroll", methods=["DELETE"])
def delete_enrollment():
    data = request.get_json(silent=True) or {}

    user_id = data.get("user_id")
    course_id = data.get("course_id")

    if not user_id or not course_id:
        return jsonify({"error": "Missing user_id or course_id"}), 400

    enrollment = Enrollment.query.filter_by(
        user_id=user_id,
        course_id=course_id
    ).first()

    if not enrollment:
        return jsonify({"error": "Enrollment not found"}), 404

    db.session.delete(enrollment)
    db.session.commit()

    return jsonify({"message": "Unenrolled successfully"}), 200


@enrollment_bp.route("/mycourses/<int:user_id>", methods=["GET"])
def my_courses(user_id):
    user = db.session.get(User, user_id)

    if not user:
        return jsonify({"error": "User not found"}), 404

    courses = [enrollment.course.to_dict() for enrollment in user.enrollments]

    return jsonify(courses), 200