export function intersectById(lists) {
  // No lists to intersect: return no meals (App should not call this without an active filter)
  if (lists.length === 0) {
    return [];
  }
  // If not, sanitize the data (no null so it doesn't break)
  const safeLists = lists.map((list) => list ?? []);

  // By default, displayed meals = 1st list
  let finalList = safeLists[0];

  // If not, iterate on the list of lists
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
