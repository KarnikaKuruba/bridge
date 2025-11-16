document.addEventListener('DOMContentLoaded', () => {
    const intro = document.getElementById('intro');
    const startButton = document.getElementById('startButton');
    const quizForm = document.getElementById('quizForm');
    const results = document.getElementById('results');
    const nextButton = document.getElementById('nextButton');
    const prevButton = document.getElementById('prevButton');
    const submitButton = document.getElementById('submitButton');
    const questionSteps = document.querySelectorAll('.question-step');
    const navButtons = document.getElementById('navigationButtons');
    let currentStep = 1;

    // --- Navigation Functions ---
    const showStep = (step) => {
        questionSteps.forEach(q => q.classList.add('hidden'));
        document.querySelector(`.question-step[data-step="${step}"]`).classList.remove('hidden');
        
        // Update button visibility
        prevButton.classList.toggle('hidden', step === 1);
        nextButton.classList.toggle('hidden', step === questionSteps.length);
        submitButton.classList.toggle('hidden', step !== questionSteps.length);
        currentStep = step;
    };

    const moveToNextStep = () => {
        // Check if a radio button is selected for the current step
        const currentQuestion = document.querySelector(`.question-step[data-step="${currentStep}"]`);
        const isAnswered = currentQuestion.querySelector('input[type="radio"]:checked');

        if (!isAnswered) {
            alert('Please select an option before continuing.');
            return;
        }

        if (currentStep < questionSteps.length) {
            showStep(currentStep + 1);
        }
    };

    const moveToPrevStep = () => {
        if (currentStep > 1) {
            showStep(currentStep - 1);
        }
    };

    // --- Event Listeners ---
    startButton.addEventListener('click', () => {
        intro.classList.add('hidden');
        quizForm.classList.remove('hidden');
        navButtons.classList.remove('hidden');
        showStep(1);
    });

    nextButton.addEventListener('click', moveToNextStep);
    prevButton.addEventListener('click', moveToPrevStep);

    // --- Submission and Classification Logic ---
    quizForm.addEventListener('submit', (e) => {
        e.preventDefault();
        quizForm.classList.add('hidden');
        navButtons.classList.add('hidden');
        results.classList.remove('hidden');
        
        // Get all form answers
        const answers = {
            impersonation: quizForm.elements.q2_impersonation.value,
            threat: quizForm.elements.q3_threat.value,
            payment: quizForm.elements.q4_payment.value,
            loss: quizForm.elements.q5_loss.value
        };

        // RUN CLASSIFICATION LOGIC
        if (answers.impersonation === 'Government' && answers.threat === 'YesThreat' && answers.payment === 'GiftCard') {
            displayHighRiskResult(answers.loss);
        } else if (answers.impersonation === 'Tech' && answers.threat === 'NoThreat') {
             // Example for a different scam type
             displayGenericResult('Tech Support Scam', 'They claimed your computer was infected and asked for remote access. Do not allow it!');
        } else {
            // Default or low-risk scenario
            displayGenericResult('Low Risk / General Inquiry', 'This contact seems suspicious, but does not match a high-risk known scam pattern.');
        }
    });

    // --- Result Display Functions ---
    const displayHighRiskResult = (lossStatus) => {
        let lossWarning = '';
        if (lossStatus === 'YesLoss') {
            lossWarning = `
                <div class="result-box high-risk">
                    <h3⚠️ IMMEDIATE ACTION REQUIRED: Financial Loss Detected</h3>
                    <p>Since you gave money/details, you must call your **Bank/Credit Card company** and **freeze your accounts** NOW. Then proceed to Step 3.</p>
                </div>`;
        }
        
        results.innerHTML = `
            <h2>🚨 URGENT CLASSIFICATION: HIGH RISK SCAM</h2>
            <div class="result-box high-risk">
                <h3>Government Impersonation / Treasury Dept. Scam</h3>
                <p>This is a **classic, high-pressure criminal scam**. The claims are entirely fake.</p>
            </div>
            
            <div class="safe-fact">
                <h4>✅ Key Fact: You Are Safe</h4>
                <p>Government agencies **NEVER** call and demand immediate payment via gift cards, wire transfers, or cryptocurrency under threat of arrest. They communicate via formal mailed letters.</p>
            </div>
            
            ${lossWarning}
            
            <h3>✅ Your Immediate Action Plan</h3>
            <ol class="action-plan">
                <li>**Step 1: DISCONNECT.** Hang up the phone immediately. Do not reply to any messages. Block the number.</li>
                <li>**Step 2: DO NOT PAY.** Ignore all demands. Do not send money, gift cards, or crypto. The threat is empty.</li>
                <li>**Step 3: REPORT.** File an official report with the authorities:
                    <ul>
                        <li><a href="https://www.ic3.gov/complaint/default.aspx/" target="_blank">FBI Internet Crime Complaint Center (IC3)</a></li>
                        <li><a href="https://reportfraud.ftc.gov/#/" target="_blank">Federal Trade Commission (FTC)</a></li>
                    </ul>
                </li>
            </ol>
            <button onclick="window.location.reload()" class="primary-button">Start New Classification</button>
        `;
    };

    const displayGenericResult = (title, message) => {
        results.innerHTML = `
            <h2>⚠️ CLASSIFICATION: Potential Scam</h2>
            <div class="result-box">
                <h3>${title}</h3>
                <p>${message}</p>
            </div>
            <h3>✅ Recommendation</h3>
            <p>Always proceed with caution. **Do not give out personal information or money.** When in doubt, call the official number for the organization (found on their official website), not the number that called you.</p>
            <button onclick="window.location.reload()" class="primary-button">Start New Classification</button>
        `;
    };
});