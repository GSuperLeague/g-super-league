CREATE TABLE IF NOT EXISTS gallery_public_samples (
  league TEXT NOT NULL,
  slot INTEGER NOT NULL CHECK (slot BETWEEN 1 AND 3),
  photo_id TEXT NOT NULL,
  jpeg BLOB NOT NULL CHECK (length(jpeg) BETWEEN 1 AND 70000),
  PRIMARY KEY (league, slot),
  UNIQUE (league, photo_id),
  FOREIGN KEY (league, photo_id) REFERENCES gallery_photos (league, id) ON DELETE CASCADE
);
