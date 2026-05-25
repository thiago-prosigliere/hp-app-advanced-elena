import { Character } from "@lib/constants/characters";
import {
  calcMagicalPower,
  calcCourage,
  calcWisdom,
  calcCunning,
  calcLoyalty,
  calculateStats,
  totalPower,
} from "./stats";

const makeCharacter = (overrides: Partial<Character> = {}): Character => ({
  id: "test",
  ...overrides,
});

describe("calcMagicalPower", () => {
  it("gives wizard +40 and non-wizard +10", () => {
    const wizard = calcMagicalPower(makeCharacter({ wizard: true }));
    const nonWizard = calcMagicalPower(makeCharacter({ wizard: false }));
    expect(wizard - nonWizard).toBe(30);
  });

  it("scores ancestry: pure-blood > half-blood > muggleborn > other", () => {
    const wizard = { wizard: true };
    const pureBlood = calcMagicalPower(
      makeCharacter({ ...wizard, ancestry: "pure-blood" })
    );
    const halfBlood = calcMagicalPower(
      makeCharacter({ ...wizard, ancestry: "half-blood" })
    );
    const muggleborn = calcMagicalPower(
      makeCharacter({ ...wizard, ancestry: "muggleborn" })
    );
    const unknown = calcMagicalPower(
      makeCharacter({ ...wizard, ancestry: "squib" })
    );
    expect(pureBlood - halfBlood).toBe(5);
    expect(halfBlood - muggleborn).toBe(5);
    expect(muggleborn - unknown).toBe(5);
  });

  it("treats muggle-born variants as muggleborn", () => {
    const wizard = { wizard: true };
    const a = calcMagicalPower(
      makeCharacter({ ...wizard, ancestry: "muggleborn" })
    );
    const b = calcMagicalPower(
      makeCharacter({ ...wizard, ancestry: "muggle-born" })
    );
    expect(a).toBe(b);
  });

  it("adds +15 for having a patronus", () => {
    const base = calcMagicalPower(makeCharacter({ wizard: true }));
    const withPatronus = calcMagicalPower(
      makeCharacter({ wizard: true, patronus: "stag" })
    );
    expect(withPatronus - base).toBe(15);
  });

  it("adds +10 for a wand and +5 more if length > 10", () => {
    const base = calcMagicalPower(makeCharacter({ wizard: true }));
    const withWand = calcMagicalPower(
      makeCharacter({
        wizard: true,
        wand: { wood: "holly", core: "phoenix", length: 9 },
      })
    );
    const withLongWand = calcMagicalPower(
      makeCharacter({
        wizard: true,
        wand: { wood: "holly", core: "phoenix", length: 11 },
      })
    );
    expect(withWand - base).toBe(10);
    expect(withLongWand - base).toBe(15);
  });

  it("treats a wand object with no wood or core as no wand", () => {
    const base = calcMagicalPower(makeCharacter({ wizard: true }));
    const emptyWand = calcMagicalPower(
      makeCharacter({ wizard: true, wand: {} })
    );
    expect(emptyWand).toBe(base);
  });

  it("clamps at 100", () => {
    const maxed = makeCharacter({
      wizard: true,
      ancestry: "pure-blood",
      patronus: "stag",
      wand: { wood: "elder", core: "phoenix", length: 15 },
    });
    expect(calcMagicalPower(maxed)).toBeLessThanOrEqual(100);
  });

  it("handles a fully empty character without throwing", () => {
    expect(calcMagicalPower(makeCharacter())).toBeGreaterThanOrEqual(0);
  });
});

describe("calcCourage", () => {
  it("base 30 + no-house 5 = 35 for an empty character", () => {
    expect(calcCourage(makeCharacter())).toBe(35);
  });

  it("scores houses Gryffindor > Hufflepuff > Ravenclaw > Slytherin", () => {
    const g = calcCourage(makeCharacter({ house: "Gryffindor" }));
    const h = calcCourage(makeCharacter({ house: "Hufflepuff" }));
    const r = calcCourage(makeCharacter({ house: "Ravenclaw" }));
    const s = calcCourage(makeCharacter({ house: "Slytherin" }));
    expect(g - h).toBe(10);
    expect(h - r).toBe(5);
    expect(r - s).toBe(5);
  });

  it("adds +15 for Hogwarts staff", () => {
    const base = calcCourage(makeCharacter());
    const staff = calcCourage(makeCharacter({ hogwartsStaff: true }));
    expect(staff - base).toBe(15);
  });

  it("adds +10 for being alive", () => {
    const base = calcCourage(makeCharacter());
    const alive = calcCourage(makeCharacter({ alive: true }));
    expect(alive - base).toBe(10);
  });
});

describe("calcWisdom", () => {
  it("base 20 + no-house 5 = 25 for an empty character", () => {
    expect(calcWisdom(makeCharacter())).toBe(25);
  });

  it("adds +25 for Hogwarts staff", () => {
    const base = calcWisdom(makeCharacter());
    const staff = calcWisdom(makeCharacter({ hogwartsStaff: true }));
    expect(staff - base).toBe(25);
  });

  it("adds +20 for having a patronus", () => {
    const base = calcWisdom(makeCharacter());
    const withPatronus = calcWisdom(makeCharacter({ patronus: "otter" }));
    expect(withPatronus - base).toBe(20);
  });

  it("ranks Ravenclaw > Slytherin > Gryffindor/Hufflepuff", () => {
    const r = calcWisdom(makeCharacter({ house: "Ravenclaw" }));
    const s = calcWisdom(makeCharacter({ house: "Slytherin" }));
    const g = calcWisdom(makeCharacter({ house: "Gryffindor" }));
    const h = calcWisdom(makeCharacter({ house: "Hufflepuff" }));
    expect(r - s).toBe(10);
    expect(s - g).toBe(5);
    expect(g).toBe(h);
  });

  it("adds +10 for a phoenix wand core (case-insensitive, substring match)", () => {
    const base = calcWisdom(makeCharacter());
    const phoenix = calcWisdom(
      makeCharacter({ wand: { core: "Phoenix feather" } })
    );
    expect(phoenix - base).toBe(10);
  });

  it("does not add the phoenix bonus for non-phoenix cores", () => {
    const base = calcWisdom(makeCharacter());
    const dragon = calcWisdom(
      makeCharacter({ wand: { core: "dragon heartstring" } })
    );
    expect(dragon).toBe(base);
  });
});

describe("calcCunning", () => {
  it("base 20 + no-house 5 = 25 for an empty character", () => {
    expect(calcCunning(makeCharacter())).toBe(25);
  });

  it("ranks Slytherin highest", () => {
    const s = calcCunning(makeCharacter({ house: "Slytherin" }));
    const r = calcCunning(makeCharacter({ house: "Ravenclaw" }));
    expect(s - r).toBe(15);
  });

  it("adds +5 per alias and caps at +25", () => {
    const none = calcCunning(makeCharacter());
    const two = calcCunning(makeCharacter({ alternate_names: ["A", "B"] }));
    const six = calcCunning(
      makeCharacter({ alternate_names: ["A", "B", "C", "D", "E", "F"] })
    );
    expect(two - none).toBe(10);
    expect(six - none).toBe(25);
  });

  it("handles missing alternate_names array", () => {
    const c = calcCunning(makeCharacter());
    expect(c).toBe(25);
  });

  it("adds +10 for pure-blood ancestry", () => {
    const base = calcCunning(makeCharacter());
    const pureBlood = calcCunning(makeCharacter({ ancestry: "pure-blood" }));
    expect(pureBlood - base).toBe(10);
  });
});

describe("calcLoyalty", () => {
  it("base 25 + no-house 5 + other-species 10 = 40 for an empty character", () => {
    expect(calcLoyalty(makeCharacter())).toBe(40);
  });

  it("ranks Hufflepuff highest", () => {
    const h = calcLoyalty(makeCharacter({ house: "Hufflepuff" }));
    const g = calcLoyalty(makeCharacter({ house: "Gryffindor" }));
    expect(h - g).toBe(10);
  });

  it("adds +20 for being alive", () => {
    const base = calcLoyalty(makeCharacter());
    const alive = calcLoyalty(makeCharacter({ alive: true }));
    expect(alive - base).toBe(20);
  });

  it("scores species correctly across all branches", () => {
    const human = calcLoyalty(makeCharacter({ species: "human" }));
    const halfGiant = calcLoyalty(makeCharacter({ species: "half-giant" }));
    const werewolf = calcLoyalty(makeCharacter({ species: "werewolf" }));
    const ghost = calcLoyalty(makeCharacter({ species: "ghost" }));
    const other = calcLoyalty(makeCharacter({ species: "house-elf" }));
    expect(halfGiant - werewolf).toBe(5);
    expect(werewolf - human).toBe(5);
    expect(human - ghost).toBe(5);
    expect(other).toBe(human); // both +10
  });

  it("adds +10 for being a wizard", () => {
    const base = calcLoyalty(makeCharacter());
    const wizard = calcLoyalty(makeCharacter({ wizard: true }));
    expect(wizard - base).toBe(10);
  });

  it("clamps at 100", () => {
    const maxed = makeCharacter({
      house: "Hufflepuff",
      alive: true,
      species: "half-giant",
      wizard: true,
    });
    expect(calcLoyalty(maxed)).toBeLessThanOrEqual(100);
  });
});

describe("calculateStats", () => {
  it("returns all five stats", () => {
    const stats = calculateStats(makeCharacter());
    expect(Object.keys(stats).sort()).toEqual(
      ["courage", "cunning", "loyalty", "magicalPower", "wisdom"].sort()
    );
  });

  it("clamps every stat between 0 and 100 for a maxed character", () => {
    const stats = calculateStats(
      makeCharacter({
        wizard: true,
        house: "Gryffindor",
        ancestry: "pure-blood",
        patronus: "stag",
        wand: { wood: "elder", core: "phoenix feather", length: 15 },
        hogwartsStaff: true,
        alive: true,
        species: "half-giant",
        alternate_names: ["A", "B", "C", "D", "E", "F"],
      })
    );
    for (const value of Object.values(stats)) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThanOrEqual(100);
    }
  });

  it("handles a completely empty character without throwing", () => {
    const stats = calculateStats({ id: "empty" });
    for (const value of Object.values(stats)) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThanOrEqual(100);
    }
  });
});

describe("totalPower", () => {
  it("sums all five stats", () => {
    expect(
      totalPower({
        magicalPower: 10,
        courage: 20,
        wisdom: 30,
        cunning: 40,
        loyalty: 50,
      })
    ).toBe(150);
  });

  it("returns 0 when every stat is 0", () => {
    expect(
      totalPower({
        magicalPower: 0,
        courage: 0,
        wisdom: 0,
        cunning: 0,
        loyalty: 0,
      })
    ).toBe(0);
  });
});
