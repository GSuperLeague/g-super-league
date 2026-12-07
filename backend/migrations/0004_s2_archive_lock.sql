-- Inactive until seasonArchives.s2 is populated by an explicit Season 2 seal.
-- Protects archived Season 2 data and matches (2026-11-16 to 2026-12-06 BJT)
-- from mutation by any Worker or client version.
CREATE TRIGGER IF NOT EXISTS gsl_s2_archive_immutable
BEFORE UPDATE OF data ON league
WHEN OLD.id = 'main'
 AND json_type(OLD.data, '$.seasonArchives.s2') = 'object'
 AND json_extract(NEW.data, '$.seasonArchives.s2') IS NOT json_extract(OLD.data, '$.seasonArchives.s2')
BEGIN
 SELECT RAISE(ABORT, 'S2_ARCHIVE_LOCKED');
END;

CREATE TRIGGER IF NOT EXISTS gsl_s2_matches_immutable
BEFORE UPDATE OF data ON league
WHEN OLD.id = 'main'
 AND json_type(OLD.data, '$.seasonArchives.s2') = 'object'
 AND (
  (SELECT json_group_array(json(value)) FROM json_each(NEW.data, '$.matches')
   WHERE julianday(json_extract(value, '$.time')) >= julianday('2026-11-16T00:00:00+08:00')
     AND julianday(json_extract(value, '$.time')) < julianday('2026-12-07T00:00:00+08:00'))
  IS NOT
  (SELECT json_group_array(json(value)) FROM json_each(OLD.data, '$.matches')
   WHERE julianday(json_extract(value, '$.time')) >= julianday('2026-11-16T00:00:00+08:00')
     AND julianday(json_extract(value, '$.time')) < julianday('2026-12-07T00:00:00+08:00'))
 )
BEGIN
 SELECT RAISE(ABORT, 'S2_MATCHES_LOCKED');
END;

CREATE TRIGGER IF NOT EXISTS gsl_s2_league_no_delete
BEFORE DELETE ON league
WHEN OLD.id = 'main' AND json_type(OLD.data, '$.seasonArchives.s2') = 'object'
BEGIN
 SELECT RAISE(ABORT, 'S2_ARCHIVE_LOCKED');
END;
