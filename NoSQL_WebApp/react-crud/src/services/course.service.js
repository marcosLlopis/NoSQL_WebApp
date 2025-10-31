import http from "../http-common";

function _normalizeCourse(obj) {
  if (!obj) return obj;
  // If it's an array, map each item
  if (Array.isArray(obj)) return obj.map(i => ({ ...i, id: i._id || i.id }));
  // Single object: map _id -> id if present
  return { ...obj, id: obj._id || obj.id };
}

class CourseDataService {
  getAll() {
    return http.get("/courses").then(res => {
      const data = _normalizeCourse(res.data);
      return { ...res, data };
    });
  }

  get(id) {
    return http.get(`/courses/${id}`).then(res => {
      const data = _normalizeCourse(res.data);
      return { ...res, data };
    });
  }

  create(data) {
    return http.post("/courses", data).then(res => {
      const dataNorm = _normalizeCourse(res.data);
      return { ...res, data: dataNorm };
    });
  }

  update(id, data) {
    return http.put(`/courses/${id}`, data).then(res => {
      const dataNorm = _normalizeCourse(res.data);
      return { ...res, data: dataNorm };
    });
  }

  delete(id) { return http.delete(`/courses/${id}`); }
  deleteAll() { return http.delete(`/courses`); }

  findByTitle(title) {
    return http.get(`/courses?title=${title}`).then(res => {
      const data = _normalizeCourse(res.data);
      return { ...res, data };
    });
  }
}

export default new CourseDataService();
