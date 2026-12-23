export function intersectById(lists) {
  // if nothing : probably no filter is on => return nothing, program will switch to default (random recipes)
  if (lists.length === 0) {
    return [];
  }
  // If not, sanitize the data (no null so it doesn't break)
  const safeLists = lists.map((list) => list ?? []);

  // By default, displayed meals = 1st list
  let finalList = safeLists[0];

  // Iterate on the list of lists
  for (let i = 1; i < safeLists.length; i++) {
    // Here's the basket of what we're gonna keep (empty at each turn)
    let kept = [];

    for (let item = 0; item < finalList.length; item++) {
      // Search each final list item in the current list of safe list. If you found it, add it to the basket
      if (safeLists[i].some((meal) => meal.idMeal === finalList[item].idMeal)) {
        kept.push(finalList[item]);
      }
    }

    // New final list = list cleared off what isn't there
    finalList = kept;
  }

  return finalList;
}
