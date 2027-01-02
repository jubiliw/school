CREATE TABLE assignment_messages (
 assignmentId TEXT NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
 authorId TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 messageId TEXT NOT NULL,
 body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 1200),
 createdAt TEXT NOT NULL,
 PRIMARY KEY(assignmentId,authorId,messageId)
);
--> statement-breakpoint
CREATE INDEX messages_by_assignment ON assignment_messages(assignmentId,createdAt);
