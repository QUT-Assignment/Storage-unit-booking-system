class SearchByStorageTypeStrategy {
  search(units, storageType) {
    return units.filter(
      unit => unit.storageType === storageType
    );
  }
}

module.exports = SearchByStorageTypeStrategy;