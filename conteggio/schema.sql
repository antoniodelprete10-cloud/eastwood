CREATE TABLE IF NOT EXISTS schede (sondaggio TEXT NOT NULL, sala TEXT NOT NULL, scheda TEXT NOT NULL, film TEXT NOT NULL, PRIMARY KEY (sondaggio, sala, scheda));
CREATE TABLE IF NOT EXISTS voti (sondaggio TEXT NOT NULL, sala TEXT NOT NULL, film TEXT NOT NULL, voti INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (sondaggio, sala, film));
CREATE TRIGGER IF NOT EXISTS conta AFTER INSERT ON schede BEGIN
  INSERT INTO voti (sondaggio, sala, film, voti) VALUES (NEW.sondaggio, NEW.sala, NEW.film, 1)
  ON CONFLICT (sondaggio, sala, film) DO UPDATE SET voti = voti + 1;
END;
