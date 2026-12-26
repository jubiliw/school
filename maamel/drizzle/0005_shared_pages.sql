CREATE TABLE assignment_pages (
 assignmentId TEXT NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
 pageId TEXT NOT NULL, version INTEGER NOT NULL, section TEXT NOT NULL,
 title TEXT NOT NULL, body TEXT NOT NULL, PRIMARY KEY(assignmentId,pageId)
);
