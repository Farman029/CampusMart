
problems 

1 item add karne time image upload karna
2 schema validations 
   phone no me no hona chahiye char or spl char not allowed 



3 problems 


if kisi user ne message kiya  alga user chat kaha dekhega 
and notification ki

  // --- UPDATED HANDLE CHANGE WITH VALIDATION ---
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Validation for Phone Number
    if (name === "sellerContact") {
      // 1. Remove anything that is NOT a number (0-9)
      const numericValue = value.replace(/[^0-9]/g, "");

      // 2. Limit to 10 digits max
      if (numericValue.length <= 10) {
        setFormData({ ...formData, [name]: numericValue });
      }
      return; // Stop here so we don't run the default update
    }

    // Default behavior for all other fields (Title, Price, etc.)
    setFormData({ ...formData, [name]: value });
  };
  // ---------------------------------------------
