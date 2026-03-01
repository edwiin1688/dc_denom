// No imports here to avoid CommonJS/ESM issues with vitest
module.exports = {
    excel: {
        getExcel: () => [],
        writeMultiplePagesExcel: () => { },
    },
    data: {
        denomIndexToDenomString: () => "",
        denomIndexListStringToDefaultDenomString: () => "",
        mergeSortArray: () => true,
    },
    convert: {
        convertDenomListStringToExcelDenomList: () => [],
        convertExcelToDenomList: () => [],
        convertExcelToDenomString: () => "",
    },
    helpers: {
        isNumber: () => true,
    },
    file: {
        emptyDir: () => { },
    },
};
