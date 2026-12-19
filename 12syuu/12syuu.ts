// ============================================
// 第12週：ユニオン型・リテラル型・型エイリアス
// 演習ファイル（生徒向け）
// ============================================

// ============================================
// 課題1：ユニオン型の基本
// ============================================

// 1-1. string | number のユニオン型
// ID は文字列でも数値でもよい
// ここにコードを書いてください
type ID = string | number; // 型を修正してください

// 1-2. IDを出力する関数
// ヒント: typeof で型を判定する
// ここにコードを書いてください
function printId(id: ID): void {
    if(typeof id === "string"){
        console.log("ID:" + id.toUpperCase())
    }else if(typeof id === "number"){
        console.log("ID:" + id.toString().padStart(5, "0"))
    }
    // string の場合は大文字で表示
    // number の場合は #00042 のような形式で表示
}

// テスト
console.log("=== ユニオン型の基本 ===");
printId("abc123");
printId(42);

// ============================================
// 課題2：リテラル型でステータス管理
// ============================================

// 2-1. ユーザーステータスをリテラル型で定義
// "active", "inactive", "pending" の3種類
// ここにコードを書いてください
type UserStatus = "active" | "inactive" | "pending"; // 型を修正してください

// 2-2. User interface を定義
// ヒント: id, name, age, status を持つ
// ここにコードを書いてください
interface User {
    id: number
    name: string
    age: number
    status: UserStatus
}
// 2-3. ステータスに応じたメッセージを返す関数
// ここにコードを書いてください
function getStatusMessage(user: User): string {
    // active: "○○さんは有効なユーザーです"
    // inactive: "○○さんは無効化されています"
    // pending: "○○さんは承認待ちです"
    if(user.status === "active"){
        return user.name + "さんは有効なユーザーです"
    }else if(user.status === "inactive"){
        return user.name + "さんは無効化されています"
    }else{
        return user.name + "さんは承認待ちです"
    }
}

// 2-4. ステータスを更新する関数
// ここにコードを書いてください
function updateStatus(user: User, newStatus: UserStatus): User {
    // 新しいステータスを持つUserを返す
    user.status = newStatus
    return user;
}

// テスト
console.log("\n=== リテラル型でステータス管理 ===");
const user1: User = { id: 1, name: "太郎", age: 20, status: "active" };
console.log(getStatusMessage(user1));
const user2 = updateStatus(user1, "inactive");
console.log(getStatusMessage(user2));

// ============================================
// 課題3：年齢判定関数（リテラル型の戻り値）
// ============================================

// 3-1. 年齢カテゴリをリテラル型で定義
// "成人", "未成年", "不明" の3種類
// ここにコードを書いてください
type AgeCategory = "成人" | "未成年" | "不明"; // 型を修正してください

// 3-2. 年齢判定関数
// 引数は number | null（年齢が不明な場合はnull）
// ここにコードを書いてください
function checkAge(age: number | null): AgeCategory {
    // null の場合: "不明"
    // 20歳以上: "成人"
    // 20歳未満: "未成年"
    if(age === null){
        return "不明"
    }else if(age >= 20){
        return "成人"
    }else{
        return "未成年"
    }
}

// テスト
console.log("\n=== 年齢判定 ===");
console.log("20歳:", checkAge(20));
console.log("15歳:", checkAge(15));
console.log("不明:", checkAge(null));

// ============================================
// 課題4：詳細な年齢判定（発展）
// ============================================

// 4-1. 詳細な年齢カテゴリ
// "child"(13未満), "teen"(13-19), "adult"(20-64), "senior"(65以上), "unknown"
// ここにコードを書いてください
type DetailedAgeCategory = "adult"; // 型を修正してください

// 4-2. 詳細な年齢判定関数
// ここにコードを書いてください
function checkDetailedAge(age: number | null): DetailedAgeCategory {
    return "adult";
}

// テスト
console.log("\n=== 詳細な年齢判定 ===");
// console.log("10歳:", checkDetailedAge(10));
// console.log("15歳:", checkDetailedAge(15));
// console.log("30歳:", checkDetailedAge(30));
// console.log("70歳:", checkDetailedAge(70));
// console.log("不明:", checkDetailedAge(null));

// ============================================
// 課題5：商品カテゴリ管理
// ============================================

// 5-1. 商品カテゴリをリテラル型で定義
// "food", "electronics", "clothing", "other" の4種類
// ここにコードを書いてください
type ProductCategory = "other"; // 型を修正してください

// 5-2. Product interface を定義
// ここにコードを書いてください
interface Product {
    id: number;
    name: string;
    price: number;
    // category を追加してください
}

// 5-3. カテゴリでフィルタリングする関数
// ここにコードを書いてください
function filterByCategory(products: Product[], category: ProductCategory): Product[] {
    return [];
}

// 5-4. カテゴリごとの商品数を表示する関数
// ここにコードを書いてください
function countByCategory(products: Product[]): void {
    // 各カテゴリの商品数を表示
}

// テスト
console.log("\n=== 商品カテゴリ管理 ===");
// const products: Product[] = [
//     { id: 1, name: "りんご", price: 100, category: "food" },
//     { id: 2, name: "スマホ", price: 50000, category: "electronics" },
//     { id: 3, name: "Tシャツ", price: 2000, category: "clothing" },
//     { id: 4, name: "パン", price: 150, category: "food" },
//     { id: 5, name: "イヤホン", price: 3000, category: "electronics" }
// ];

// const foodProducts = filterByCategory(products, "food");
// console.log("食品:", foodProducts);
// countByCategory(products);

// ============================================
// 課題6：typeof による型ガード
// ============================================

// 6-1. 値を整形する関数
// string: 大文字に変換
// number: 小数点以下2桁で表示
// boolean: "はい" または "いいえ" に変換
// ここにコードを書いてください
type FormatableValue = string | number | boolean;

function formatValue(value: FormatableValue): string {
    // typeof で型を判定して処理を分岐
    return String(value);
}

// テスト
console.log("\n=== typeof による型ガード ===");
console.log(formatValue("hello"));     // "HELLO"
console.log(formatValue(3.14159));     // "3.14"
console.log(formatValue(true));        // "はい"
console.log(formatValue(false));       // "いいえ"

// ============================================
// 課題7：型エイリアスの活用（発展）
// ============================================

// 7-1. APIレスポンスの型を定義
// 成功時: { success: true, data: T }
// 失敗時: { success: false, error: string }
// ここにコードを書いてください
// type ApiResponse<T> = ...;

// 7-2. レスポンスを処理する関数
// ここにコードを書いてください
// function handleUserResponse(response: ApiResponse<User>): void {
//     if (response.success) {
//         console.log("ユーザー:", response.data.name);
//     } else {
//         console.log("エラー:", response.error);
//     }
// }

// テスト
console.log("\n=== APIレスポンス ===");
// const successResponse: ApiResponse<User> = {
//     success: true,
//     data: { id: 1, name: "太郎", age: 20, status: "active" }
// };
// const errorResponse: ApiResponse<User> = {
//     success: false,
//     error: "ユーザーが見つかりません"
// };
// handleUserResponse(successResponse);
// handleUserResponse(errorResponse);

// ============================================
// 課題8：交差型の活用
// ============================================

// 8-1. Name interface と Age interface を定義しよう
// ここにコードを書いてください
// interface Name {
//     firstName: string;
//     lastName: string;
// }
// interface Age {
//     age: number;
// }

// 8-2. Name & Age の交差型 Person を定義しよう
// ここにコードを書いてください
// type Person = Name & Age;

// 8-3. Person 型の変数を作成して表示しよう
// ここにコードを書いてください

console.log("\n=== 交差型 ===");
// ここにコードを書いてください

// ============================================
// 課題9：in による型ガード
// ============================================

// 9-1. Circle interface と Rectangle interface を定義しよう
// ヒント: Circle は radius: number, Rectangle は width, height: number を持つ
// ここにコードを書いてください
// interface Circle {
//     radius: number;
// }
// interface Rectangle {
//     width: number;
//     height: number;
// }

// 9-2. 面積を計算する関数（in で型ガード）
// ヒント: "radius" in shape で Circle か判定
// ここにコードを書いてください
// function getArea(shape: Circle | Rectangle): number {
//
// }

// テスト
console.log("\n=== in による型ガード ===");
// const circle: Circle = { radius: 5 };
// const rect: Rectangle = { width: 4, height: 3 };
// console.log("円の面積:", getArea(circle));      // 約78.54
// console.log("長方形の面積:", getArea(rect));    // 12

// ============================================
// 課題10：型エイリアスの複合活用（発展）
// ============================================

// 10-1. テーマをリテラル型で定義しよう
// "light" | "dark" の2種類
// ここにコードを書いてください
// type Theme = ...;

// 10-2. AppSettings 型を定義しよう
// language: string, theme: Theme, fontSize: number を持つ
// ここにコードを書いてください
// type AppSettings = { ... };

// 10-3. デフォルト設定を返す関数を実装しよう
// ここにコードを書いてください
// function getDefaultSettings(): AppSettings {
//
// }

// 10-4. テーマを変更する関数を実装しよう
// ここにコードを書いてください
// function changeTheme(settings: AppSettings, theme: Theme): AppSettings {
//
// }

// テスト
console.log("\n=== 型エイリアスの複合活用 ===");
// const settings = getDefaultSettings();
// console.log("デフォルト設定:", settings);
// const darkSettings = changeTheme(settings, "dark");
// console.log("テーマ変更後:", darkSettings);

console.log("\n=== 演習完了 ===");