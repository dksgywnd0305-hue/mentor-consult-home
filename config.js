// 로그인 설정 (공개되어도 되는 값입니다. 실제 잠금은 Firestore 보안 규칙이 합니다)
// 상담자료 빌더와 같은 프로젝트라 멘토 명단을 함께 씁니다. 이메일은 여기에 적지 않습니다.
export const firebaseConfig = {
  apiKey: "AIzaSyAVhx2CfWtUV7k-zXncEecVN7pBvRevcJA",
  authDomain: "sbs-consult-builder.firebaseapp.com",
  projectId: "sbs-consult-builder",
  appId: "1:710560287977:web:f8535542dd89945c853478"
};
export const 저장소 = "https://firestore.googleapis.com/v1/";
export const 계정소 = "https://identitytoolkit.googleapis.com/v1/";
export const 시험로그인 = "";
// true면 비밀번호 없이 누구나 봅니다. 다시 잠그려면 false로 바꾸고 저장소 규칙(locked)도 함께 되돌려야 합니다.
export const 공개 = true;
