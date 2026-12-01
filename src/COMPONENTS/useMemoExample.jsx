import { useMemo, useState } from "react";

function UseMemoExample() {
    const [selected, setSelected] = useState(0);
    const [other, setOther] = useState(0);
    const [calculationCount, setCalculationCount] = useState(1);

    const costlyResult = useMemo(() => {
        let result = 0;
        for (let i = 0; i < 200_000; i++) {
            result += i % 10;
        }

        return selected * 2;
    }, [selected]);

    function selectValue(value) {
        if (value !== selected) {
            setSelected(value);
            setCalculationCount((current) => current + 1);
        }
    }

    return (
        <main className="memo-card">
            <p className="eyebrow">React Hook</p>
            <h1>useMemo példa</h1>

            <div className="results" aria-live="polite">
                <div>
                    <span>Kiválasztva</span>
                    <strong>{selected}</strong>
                </div>
                <div>
                    <span>Eredmény</span>
                    <strong>{costlyResult}</strong>
                </div>
                <div>
                    <span>Egyéb állapot</span>
                    <strong>{other}</strong>
                </div>
                <div>
                    <span>Újraszámolások</span>
                    <strong>{calculationCount}</strong>
                </div>
            </div>

            <div className="button-group" aria-label="Kiválasztott érték">
                {[1, 2, 3].map((value) => (
                    <button
                        key={value}
                        type="button"
                        className={selected === value ? "active" : ""}
                        onClick={() => selectValue(value)}
                    >
                        {value}
                    </button>
                ))}
            </div>

            <button type="button" className="secondary-button" onClick={() => setOther((current) => current + 1)}>
                Egyéb állapot frissítése
            </button>
        </main>
    );
}

export default UseMemoExample;
