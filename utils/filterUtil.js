
export const filterArr = (array, filterBy, condition, value) => {
    if (!Array.isArray(array)) {
        throw new TypeError("First argument must be an array");
    }
    if (filterBy === undefined || value === undefined || condition === undefined) {
        return array;
    }

    const validConditions = ['=', '!=', '>', '<', '>=', '<='];
    if (!validConditions.includes(condition)) {
        throw new Error(`Invalid condition. Allowed: ${validConditions.join(', ')}`);
    }

    const filterByField = filterBy; 
    const targetValue = typeof value === 'string' ? value.toLowerCase() : value;

    return array.filter(item => {
        let currentItemValue = item[filterByField];
        
        if (typeof currentItemValue === 'string') {
            currentItemValue = currentItemValue.toLowerCase();
        }

        switch (condition) {
            case '=':
                return currentItemValue === targetValue;
            case '!=':
                return currentItemValue !== targetValue;
            case '>':
                return currentItemValue > targetValue;
            case '<':
                return currentItemValue < targetValue;
            case '>=':
                return currentItemValue >= targetValue;
            case '<=':
                return currentItemValue <= targetValue;
            default:
                return false;
        }
    });
};