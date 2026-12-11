// // 1. Export from one file, import in another

// export function add(a,b) {
//     return a + b;
// }

// // 2. Named and default exports

// export const TAX_RATE = 0.12;

// export function add(a,b) {
//     return a + b;
// }

// export default function double(number) {
//     return number * 2;
// }

// 3. Rename or group imports

export function add(a,b){
    return a + b;
}

export function double(number) {
    return number * 2;
}

// 4. Modules have their own scope
let score = 0;

export function addPoint() {
    score += 1;
}

export function getScore() {
    return score;
}

// 5. Practice : export from one file, import in another

// formatPeso(amount) returns text like "P25.00".  Export it by name.
export function formatPeso(amt){
    return `₱${amt.toFixed(2)}`;
}

// addTax(amount) returns amount x 1.12. Make it the default export.
export default function addTax(amt) {
    return amt * 1.12;
}
