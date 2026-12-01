* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', sans-serif;
}

body {
    min-height: 100vh;
    background: linear-gradient(135deg, #eaf6ff, #c9e6ff);
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
}

.container {
    width: 100%;
    max-width: 380px;
}

.calculator {
    background: #ffffff;
    padding: 28px;
    border-radius: 25px;
    box-shadow: 0 15px 40px rgba(30, 80, 130, 0.15);
}

.header {
    text-align: center;
    margin-bottom: 25px;
}

.header h2 {
    color: #17365d;
    font-size: 28px;
    margin-bottom: 6px;
}

.header p {
    color: #7b9bbd;
    font-size: 13px;
}

.display {
    background: #edf7ff;
    padding: 18px;
    border-radius: 15px;
    margin-bottom: 22px;
    text-align: right;
    min-height: 95px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
}

#previous {
    color: #7b9bbd;
    font-size: 14px;
    min-height: 20px;
}

#result {
    width: 100%;
    border: none;
    outline: none;
    background: transparent;
    color: #17365d;
    font-size: 32px;
    font-weight: 600;
    text-align: right;
}

.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
}

button {
    height: 58px;
    border: none;
    border-radius: 14px;
    background: #edf5fc;
    color: #17365d;
    font-size: 19px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.2s ease;
}

button:hover {
    background: #d8ebff;
    transform: translateY(-2px);
}

button:active {
    transform: scale(0.94);
}

.operator {
    background: #d5eaff;
    color: #245b91;
}

.clear, .delete {
    background: #e4f1ff;
    color: #245b91;
}

.equal {
    background: #397fbd;
    color: white;
}

.equal:hover {
    background: #286ba7;
}

.zero {
    grid-column: span 2;
}

.footer {
    text-align: center;
    margin-top: 22px;
    color: #91a9c2;
    font-size: 12px;
}

@media (max-width: 400px) {
    .calculator {
        padding: 20px;
    }

    button {
        height: 53px;
    }
}
