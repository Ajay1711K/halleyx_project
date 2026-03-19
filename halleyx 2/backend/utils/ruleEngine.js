const vm = require('vm');

exports.evaluateCondition = (condition, inputData) => {
  try {
    // Create a new sandbox with the input data
    const context = { ...inputData };
    vm.createContext(context);
    
    // Evaluate the condition
    const script = new vm.Script(`result = (${condition})`);
    script.runInContext(context);
    
    return !!context.result;
  } catch (error) {
    console.error('Rule evaluation error:', error.message);
    return false;
  }
};
