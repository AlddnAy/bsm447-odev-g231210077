// Ödül sahibinin adını al
export function getLaureateName(laureate) {

  return (
    laureate?.knownName?.en ||
    laureate?.orgName?.en ||
    'Bilinmeyen ödül sahibi'
  );
}

// Nobel Fizik Ödülünü bul
export function getPhysicsPrize(laureate) {

  return laureate?.nobelPrizes?.find(
    (prize) => prize.category?.en === 'Physics'
  );
}

// Nobel Fizik Ödülü yılını al
export function getAwardYear(laureate) {

  const prize = getPhysicsPrize(laureate);

  return prize?.awardYear || 'Bilinmiyor';
}

// Ödül yılındaki yaşı hesapla
export function calculateAwardAge(birthDate, awardYear) {

  if (!birthDate || !awardYear) {
    return null;
  }

  const birthYear = Number(
    String(birthDate).split('-')[0]
  );

  const prizeYear = Number(awardYear);

  if (
    !Number.isInteger(birthYear) ||
    !Number.isInteger(prizeYear) ||
    birthYear <= 0 ||
    prizeYear < birthYear
  ) {
    return null;
  }

  return prizeYear - birthYear;
}

// Ödül yılına göre eskiden yeniye sırala
export function sortByAwardYear(laureates) {

  return [...laureates].sort((a, b) => {

    const yearA =
      Number(getAwardYear(a)) || Infinity;

    const yearB =
      Number(getAwardYear(b)) || Infinity;

    if (yearA === yearB) {
      return getLaureateName(a).localeCompare(
        getLaureateName(b)
      );
    }

    return yearA - yearB;
  });
}

export function sortByName(laureates, direction = 'asc') {

  return [...laureates].sort((a, b) => {

    const nameA = getLaureateName(a);
    const nameB = getLaureateName(b);

    if (direction === 'asc') {
      return nameA.localeCompare(nameB, 'en');
    }

    return nameB.localeCompare(nameA, 'en');
  });
}