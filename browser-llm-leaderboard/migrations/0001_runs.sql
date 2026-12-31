-- One row per browser, model, question suite and device type. A new run replaces the old one.
CREATE TABLE runs (
  client_id TEXT NOT NULL,
  model_id TEXT NOT NULL,
  suite INTEGER NOT NULL,
  device TEXT NOT NULL,
  quality REAL NOT NULL,
  reasoning REAL NOT NULL,
  facts REAL NOT NULL,
  instructions REAL NOT NULL,
  json REAL NOT NULL,
  tps REAL NOT NULL,
  answers TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (suite, model_id, device, client_id)
);
