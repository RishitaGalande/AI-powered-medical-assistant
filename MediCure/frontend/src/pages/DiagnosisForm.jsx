import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff, Loader2 } from 'lucide-react';
import axios from 'axios';
import Select from 'react-select'; // <-- 1. Import react-select

// 2. The full list of symptoms, cleaned and formatted
const allSymptoms = [
  "Abnormal involuntary movements", "Abnormal appearing skin", "Abnormal appearing tongue", "Abnormal appearing nails", "Abnormal movement of eyelid", "Abnormal size or shape of ear", "Absence of menstruation", "Abusing alcohol", "Ache all over", "Acne or pimples", "Allergic reaction", "Ankle pain", "Ankle swelling", "Ankle stiffness or tightness", "Ankle weakness", "Antisocial behavior", "Anxiety and nervousness", "Apnea", "Arm cramps or spasms", "Arm pain", "Arm stiffness or tightness", "Arm swelling", "Arm weakness", "Arm lump or mass", "Back pain", "Back cramps or spasms", "Back mass or lump", "Back stiffness or tightness", "Back swelling", "Back weakness", "Bedwetting", "Bladder mass", "Bleeding from ear", "Bleeding from eye", "Bleeding gums", "Bleeding in mouth", "Bleeding or discharge from nipple", "Blindness", "Blood clots during menstrual periods", "Blood in stool", "Blood in urine", "Bones are painful", "Bowlegged or knock-kneed", "Breathing fast", "Bumps on penis", "Burning abdominal pain", "Burning chest pain", "Change in skin mole size or color", "Changes in stool appearance", "Chest tightness", "Chest pain", "Chills", "Cloudy eye", "Congestion in chest", "Constipation", "Cough", "Coughing up sputum", "Cramps and spasms", "Cross-eyed", "Coryza", "Decreased appetite", "Decreased heart rate", "Delusions or hallucinations", "Depression", "Depressive or psychotic symptoms", "Diaper rash", "Diarrhea", "Difficulty breathing", "Difficulty eating", "Difficulty in swallowing", "Difficulty speaking", "Diminished hearing", "Diminished vision", "Discharge in stools", "Disturbance of memory", "Disturbance of smell or taste", "Dizziness", "Double vision", "Drainage in throat", "Drug abuse", "Dry lips", "Dry or flaky scalp", "Early or late onset of menopause", "Ear pain", "Elbow cramps or spasms", "Elbow pain", "Elbow stiffness or tightness", "Elbow swelling", "Elbow weakness", "Elbow lump or mass", "Emotional symptoms", "Excessive anger", "Excessive appetite", "Excessive growth", "Excessive urination at night", "Eye burns or stings", "Eye deviation", "Eye moves abnormally", "Eye pain", "Eye redness", "Eye strain", "Eyelid lesion or rash", "Eyelid retracted", "Eyelid swelling", "Facial pain", "Fainting", "Fatigue", "Fears and phobias", "Feeling cold", "Feeling hot", "Feeling hot and cold", "Feeling ill", "Feet turned in", "Fever", "Flatulence", "Flushing", "Focal weakness", "Foot or toe cramps or spasms", "Foot or toe pain", "Foot or toe stiffness or tightness", "Foot or toe swelling", "Foot or toe weakness", "Foot or toe lump or mass", "Foreign body sensation in eye", "Frequent menstruation", "Frequent urination", "Frontal headache", "Fluid in ear", "Fluid retention", "Flu-like syndrome", "Groin mass", "Groin pain", "Gum pain", "Hand or finger lump or mass", "Hand or finger pain", "Hand or finger stiffness or tightness", "Hand or finger swelling", "Hand or finger weakness", "Hand or finger cramps or spasms", "Headache", "Heartburn", "Heavy menstrual flow", "Hesitancy", "Hip pain", "Hip stiffness or tightness", "Hip swelling", "Hip weakness", "Hip lump or mass", "Hoarse voice", "Hostile behavior", "Hot flashes", "Hurts to breath", "Hysterical behavior", "Impotence", "Incontinence of stool", "Increased heart rate", "Infant feeding problem", "Infant spitting up", "Infrequent menstruation", "Infertility", "Insomnia", "Intermenstrual bleeding", "Involuntary urination", "Irregular appearing scalp", "Irregular belly button", "Irregular heartbeat", "Irritable infant", "Itchy ear(s)", "Itchy eyelid", "Itching of skin", "Itching of the anus", "Itching of scrotum", "Jaundice", "Jaw pain", "Jaw swelling", "Joint pain", "Joint stiffness or tightness", "Joint swelling", "Kidney mass", "Knee cramps or spasms", "Knee pain", "Knee stiffness or tightness", "Knee swelling", "Knee weakness", "Knee lump or mass", "Lack of growth", "Lacrimation", "Leg cramps or spasms", "Leg pain", "Leg stiffness or tightness", "Leg swelling", "Leg weakness", "Leg lump or mass", "Lip sore", "Lip swelling", "Long menstrual periods", "Loss of sensation", "Loss of sex drive", "Low back pain", "Low back cramps or spasms", "Low back stiffness or tightness", "Low back swelling", "Low back weakness", "Low self-esteem", "Low urine output", "Lower abdominal pain", "Lower body pain", "Lump in throat", "Lump or mass of breast", "Lump over jaw", "Lymphedema", "Mass in scrotum", "Mass on ear", "Mass on eyelid", "Mass on vulva", "Mass or swelling around the anus", "Melena", "Mouth dryness", "Mouth pain", "Mouth ulcer", "Muscle cramps, contractures, or spasms", "Muscle pain", "Muscle stiffness or tightness", "Muscle swelling", "Muscle weakness", "Nailbiting", "Nasal congestion", "Nausea", "Neck pain", "Neck cramps or spasms", "Neck stiffness or tightness", "Neck swelling", "Neck weakness", "Neck mass", "Nightmares", "Nosebleed", "Nose deformity", "Obsessions and compulstions", "Pain during intercourse", "Pain during pregnancy", "Pain in eye", "Pain in gums", "Pain in testicles", "Pain of the anus", "Pain or soreness of breast", "Painful menstruation", "Painful sinuses", "Painful urination", "Pallor", "Palpitations", "Paresthesia", "Pelvic pain", "Pelvic pressure", "Penis pain", "Penis redness", "Penile discharge", "Peripheral edema", "Plugged feeling in ear", "Polyuria", "Poor circulation", "Posture problems", "Postpartum problems of the breast", "Premature ejaculation", "Premenstrual tension or irritability", "Problems during pregnancy", "Problems with movement", "Problems with orgasm", "Problems with shape or size of breast", "Pulling at ears", "Pupils unequal", "Pus draining from ear", "Pus in sputum", "Pus in urine", "Rectal bleeding", "Redness in ear", "Redness in or around nose", "Regurgitation", "Restlessness", "Retention of urine", "Ringing in ear", "Rib pain", "Runny nose", "Scanty menstrual flow", "Seizures", "Sharp abdominal pain", "Sharp chest pain", "Shortness of breath", "Shoulder cramps or spasms", "Shoulder pain", "Shoulder stiffness or tightness", "Shoulder swelling", "Shoulder weakness", "Shoulder lump or mass", "Side pain", "Sinus congestion", "Skin growth", "Skin irritation", "Skin lesion", "Skin moles", "Skin oiliness", "Skin on arm or hand looks infected", "Skin on head or neck looks infected", "Skin on leg or foot looks infected", "Skin pain", "Skin rash", "Skin swelling", "Sleepiness", "Sleepwalking", "Slurring words", "Smoking problems", "Sneezing", "Sore in nose", "Sore throat", "Spots or clouds in vision", "Spotting or bleeding during pregnancy", "Stiffness all over", "Stomach bloating", "Stuttering or stammering", "Suprapubic pain", "Sweating", "Swelling of scrotum", "Swollen abdomen", "Swollen eye", "Swollen lymph nodes", "Swollen or red tonsils", "Swollen tongue", "Symptoms of bladder", "Symptoms of eye", "Symptoms of infants", "Symptoms of prostate", "Symptoms of the face", "Symptoms of the kidneys", "Symptoms of the scrotum and testes", "Temper problems", "Thirst", "Throat feels tight", "Throat irritation", "Throat redness", "Throat swelling", "Too little hair", "Toothache", "Underweight", "Unpredictable menstruation", "Unusual color or odor to urine", "Unwanted hair", "Upper abdominal pain", "Uterine contractions", "Vaginal bleeding after menopause", "Vaginal discharge", "Vaginal dryness", "Vaginal itching", "Vaginal pain", "Vaginal redness", "Vomiting", "Vomiting blood", "Vulvar irritation", "Vulvar sore", "Warts", "Weakness", "Weight gain", "Wheezing", "White discharge from eye", "Wrist pain", "Wrist stiffness or tightness", "Wrist swelling", "Wrist weakness", "Wrist lump or mass", "Wrinkles on skin"
].sort(); // Sort alphabetically

// 3. Format the list for react-select
const symptomOptions = allSymptoms.map(symptom => ({
  value: symptom.toLowerCase(), // Send lowercase value to backend
  label: symptom                // Show formatted label to user
}));

const DiagnosisForm = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [formData, setFormData] = useState({
    symptoms: [], // This will now store objects from react-select
    duration: '',
    age: '',
    gender: '',
    preExistingConditions: [], // You can apply this same dropdown logic for these too
    lifestyleFactors: []
  });

  // Simplified handler for react-select
  const handleSymptomChange = (selectedOptions) => {
    setFormData(prev => ({
      ...prev,
      symptoms: selectedOptions || []
    }));
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.symptoms.length === 0) {
      alert('Please select at least one symptom.');
      return;
    }
    if (!formData.age || !formData.gender || !formData.duration) {
      alert('Please fill in all required fields.');
      return;
    }

    setIsLoading(true);

    // 4. Convert symptom objects to simple strings before sending
    const submissionData = {
      ...formData,
      symptoms: formData.symptoms.map(symptom => symptom.label)
    };

    try {
      const response = await axios.post('/api/predict', submissionData);
      localStorage.setItem('diagnosisResults', JSON.stringify(response.data));
      navigate('/results');
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // The rest of your component remains largely the same...

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Medical Diagnosis Form</h1>
        <p className="text-lg text-gray-600">
          Please provide detailed information about your symptoms and health status.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Symptoms Section */}
        <div className="card">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">Symptoms *</h2>
            <p className="text-gray-600">Type to search and select all symptoms that apply:</p>
            
            {/* 5. Replace checkbox grid with the new Select component */}
            <Select
              options={symptomOptions}
              value={formData.symptoms}
              onChange={handleSymptomChange}
              isMulti
              placeholder="Type to search and select symptoms..."
              className="text-gray-900"
              classNamePrefix="react-select"
            />
          </div>
        </div>

        {/* Basic Information Section (no changes needed) */}
        <div className="card">
           <h2 className="text-2xl font-semibold text-gray-900 mb-4">Basic Information *</h2>
           <div className="grid md:grid-cols-3 gap-6">
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">
                 Duration of Symptoms (days)
               </label>
               <input
                type="number"
                min="1"
                value={formData.duration}
                onChange={(e) => handleInputChange('duration', e.target.value)}
                className="input-field"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Age
              </label>
              <input
                type="number"
                min="1"
                max="120"
                value={formData.age}
                onChange={(e) => handleInputChange('age', e.target.value)}
                className="input-field"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gender
              </label>
              <select
                value={formData.gender}
                onChange={(e) => handleInputChange('gender', e.target.value)}
                className="input-field"
                required
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>
        
        {/* ... (Other form sections like Pre-existing Conditions can be left as is) ... */}

        {/* Submit Button */}
        <div className="flex justify-center">
          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary text-lg px-8 py-3 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <span>Get Diagnosis</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DiagnosisForm;