export default function Download_a_Ball(){
    return (            <div>
              <button
                onClick={() => {
                  SetProduct({ ...Product, [key]: value > 0 ? value - 1 : 0 });
                  if (value > 0) {
                    Meniger[key] += 1;
                  }
                }}
              >
                Download a Ball
              </button>
            </div>)
}