export default function Adding_a_ball(){
    return (<div>
              <button
                onClick={() => {
                  if (Meniger[key] > 0) {
                    SetProduct({ ...Product, [key]: value + 1 });
                    Meniger[key] -= 1;
                  }
                }}
              >
                Adding a ball
              </button>
            </div>)
}