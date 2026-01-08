// Utility to serialize MongoDB documents (convert ObjectId to string)
const { ObjectId } = require('mongodb');

const serializeDocument = (doc) => {
  if (!doc) return doc;
  
  if (Array.isArray(doc)) {
    return doc.map(serializeDocument);
  }
  
  if (typeof doc === 'object') {
    const serialized = { ...doc };
    
    // Convert _id if it exists and is an ObjectId
    if (serialized._id) {
      if (ObjectId.isValid(serialized._id)) {
        // If it's already a string ObjectId, keep it
        if (typeof serialized._id === 'string') {
          // Already a string, keep it
        } else if (serialized._id.toString && typeof serialized._id.toString === 'function') {
          serialized._id = serialized._id.toString();
        } else if (serialized._id instanceof ObjectId) {
          serialized._id = serialized._id.toString();
        }
      }
    }
    
    // Recursively serialize nested objects that might have ObjectIds
    for (const key in serialized) {
      if (serialized[key] && typeof serialized[key] === 'object' && !Array.isArray(serialized[key]) && !(serialized[key] instanceof Date)) {
        if (serialized[key]._id && ObjectId.isValid(serialized[key]._id)) {
          serialized[key] = serializeDocument(serialized[key]);
        }
      }
    }
    
    return serialized;
  }
  
  return doc;
};

module.exports = { serializeDocument };

