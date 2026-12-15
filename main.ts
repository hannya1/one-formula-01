import { mkdirSync, writeFileSync } from "node:fs";

const MIN_CHARS = 1;
const MAX_CHARS = 1000;
const OUTPUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";
const ENCODING = "utf8";
const ENTRY_PATH = `${OUTPUT_DIR}/${ENTRY_FILE}`;
const LOG_LABEL = "one-formula entry";
const ENTRY_KIND = "formula";

const entry = `FACE: Mara,34—oval face,wide-set almond brown eyes 1 eye-width apart,straight thick brows,short straight nose,full lower lip,warm brown skin,black centre-part hairline,mole left cheek. Same seed+face ref always.
STYLE+LIGHT: matte gouache editorial; teal/ochre/cream/coral only; dry-brush grain,no gloss; soft window key camera-left 45°,warm rim right,low contrast,5200K.
TEMPLATE: [FACE]+[STYLE+LIGHT]+[SCENE]+[POSE=standing,weight left]+[WARDROBE=mustard coat,cream scarf]+[CAMERA=50mm waist-up,eye-level]. NEG: no new face/age/hair,palette creep,plastic skin,extra fingers.
3 SCENES (change only SCENE+POSE): 1 rainy market,umbrella up; 2 night train,reading by window; 3 rooftop garden,watering herbs at dawn.
REUSE: swap FACE block for another character; keep all other slots+defaults.
CHECK pass/fail: eye spacing,brows,nose,mouth,mole,hairline,skin match? key left,rim right? palette clean? hands 5 fingers,no drift/warp? grain even,no noise/shine? Any NO: regenerate,fix only that slot.`;

if (entry.length < MIN_CHARS || entry.length > MAX_CHARS) {
  throw new Error(
    `entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${entry.length}`,
  );
}
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(ENTRY_PATH, entry, ENCODING);
console.log(`${LOG_LABEL} (${ENTRY_KIND}): wrote ${entry.length} chars`);
