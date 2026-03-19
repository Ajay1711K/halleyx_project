/**
 * Safe Rule Engine Evaluator
 * STRICTLY NO eval(). Parses simple expressions securely.
 */
class RuleEngine {
    /**
     * Evaluates a condition like "leaveDays > 5 && type == 'Sick'"
     * @param {string} condition 
     * @param {object} context 
     * @returns {boolean}
     */
    evaluate(condition, context) {
        if (!condition || condition === 'true') return true;
        if (condition === 'false') return false;

        // Simple tokenizer and evaluator for AND logic
        // E.g., "leaveDays > 5 && type == 'Sick'"
        const conditions = condition.split('&&').map(c => c.trim());
        
        for (const c of conditions) {
            if (!this._evaluateSingle(c, context)) {
                return false;
            }
        }
        return true;
    }

    _evaluateSingle(condition, context) {
        // Match expressions like: variable > value
        // Supported operators: ==, !=, >, <, >=, <=
        const operatorRegex = /(==|!=|>=|<=|>|<)/;
        const parts = condition.split(operatorRegex);
        
        if (parts.length !== 3) {
            console.warn(`Invalid rule format: ${condition}`);
            return false;
        }

        const variable = parts[0].trim();
        const operator = parts[1].trim();
        let valueStr = parts[2].trim();

        // Extract raw target value and handle quotes for strings
        let value;
        if (valueStr.startsWith("'") && valueStr.endsWith("'")) {
            value = valueStr.slice(1, -1);
        } else if (valueStr.startsWith('"') && valueStr.endsWith('"')) {
            value = valueStr.slice(1, -1);
        } else if (!isNaN(Number(valueStr))) {
            value = Number(valueStr);
        } else if (valueStr === 'true') {
            value = true;
        } else if (valueStr === 'false') {
            value = false;
        } else {
            value = valueStr;
        }

        const contextValue = context[variable];

        switch (operator) {
            case '==': return contextValue == value;
            case '!=': return contextValue != value;
            case '>': return Number(contextValue) > Number(value);
            case '<': return Number(contextValue) < Number(value);
            case '>=': return Number(contextValue) >= Number(value);
            case '<=': return Number(contextValue) <= Number(value);
            default: return false;
        }
    }
}

module.exports = new RuleEngine();
