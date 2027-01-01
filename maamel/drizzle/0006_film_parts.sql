CREATE TABLE IF NOT EXISTS film_parts (
 assignmentId TEXT NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
 studentId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 filmId TEXT NOT NULL, part INTEGER NOT NULL, data TEXT NOT NULL, createdAt TEXT NOT NULL,
 PRIMARY KEY(assignmentId,studentId,filmId,part)
);
--> statement-breakpoint
CREATE TRIGGER IF NOT EXISTS delete_work_films AFTER DELETE ON work
BEGIN
 DELETE FROM film_parts WHERE assignmentId=OLD.assignmentId AND studentId=OLD.studentId;
END;
