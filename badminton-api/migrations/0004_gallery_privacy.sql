CREATE TABLE IF NOT EXISTS gallery_photo_details (
  league TEXT NOT NULL,
  id TEXT NOT NULL,
  mosaic TEXT NOT NULL CHECK (length(mosaic) = 144 AND mosaic NOT GLOB '*[^0-9a-f]*'),
  caption TEXT,
  analysis TEXT CHECK (analysis IS NULL OR json_valid(analysis)),
  PRIMARY KEY (league, id),
  FOREIGN KEY (league, id) REFERENCES gallery_photos (league, id) ON DELETE CASCADE
);
