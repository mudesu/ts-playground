// ============================================
// 第13週：ジェネリクス・より実践的な型
// 演習ファイル（生徒向け）
// ============================================

// ============================================
// 課題1：ジェネリクス関数の基本
// ============================================

// 1-1. 配列の最初の要素を返す関数
// ヒント: function first<T>(arr: T[]): T | undefined
// ここにコードを書いてください
function first<t>(arr: t[]): t | undefined{
    return arr[0];
}

// 1-2. 配列の最後の要素を返す関数
// ここにコードを書いてください
function last<t>(arr: t[]): t | undefined {
    return arr[arr.length - 1];
}

// 1-3. 配列が空かどうかを判定する関数
// ここにコードを書いてください
function isEmpty<t>(arr: t[]): boolean {
    return arr.length === 0;
}

// テスト
console.log("=== ジェネリクス関数 ===");
const numbers = [10, 20, 30, 40, 50];
const names = ["太郎", "花子", "次郎"];

console.log("first(numbers):", first(numbers));
console.log("first(names):", first(names));
console.log("last(numbers):", last(numbers));
console.log("isEmpty([]):", isEmpty([]));
console.log("isEmpty(numbers):", isEmpty(numbers));

// ============================================
// 課題2：条件検索関数
// ============================================

// 2-1. 条件に合う最初の要素を返す関数
// ヒント: function find<T>(arr: T[], predicate: (item: T) => boolean): T | undefined
// ここにコードを書いてください
function find<t>(arr: t[], predicate: (item: t) => boolean): t | undefined {
    for (const item of arr) {
        if (predicate(item)) {
            return item;
        }
    }
    return undefined;
}

// テスト
console.log("\n=== 条件検索 ===");
console.log("25より大きい最初の数:", find(numbers, (n) => n > 25));
console.log("'花'を含む名前:", find(names, (name) => name.includes("花")));

// ============================================
// 課題3：ジェネリック interface
// ============================================

// 3-1. Box interface を定義
// ヒント: interface Box<T> { value: T; }
// ここにコードを書いてください
interface Box<T> {
    value: T;
}

// 3-2. 使用例
const numberBox: Box<number> = { value: 42 };
const stringBox: Box<string> = { value: "hello" };

console.log("\n=== Box interface ===");
console.log("numberBox:", numberBox);
console.log("stringBox:", stringBox);

// ============================================
// 課題4：APIレスポンスの型
// ============================================
{
// 4-1. ApiResponse 型を定義
// 成功時: { success: true; data: T }
// 失敗時: { success: false; error: string }
// ここにコードを書いてください
type ApiResponse<T> = 
    | { success: true; data: T}
    | { success: false; error: string }

// 4-2. User interface
interface User {
    id: number;
    name: string;
    age: number;
}

// 4-3. レスポンスを処理する関数
// ここにコードを書いてください
function handleResponse<T>(response: ApiResponse<T>): void {
    // success が true なら data を表示
    // success が false なら error を表示
    if (response.success) {
        console.log("成功:", response.data);
        } else {
        console.log("失敗:", response.error);
        }
}

// テスト
console.log("\n=== APIレスポンス ===");
const successResponse: ApiResponse<User> = {
    success: true,
    data: { id: 1, name: "太郎", age: 20 }
};
const errorResponse: ApiResponse<User> = {
    success: false,
    error: "ユーザーが見つかりません"
};
handleResponse(successResponse);
handleResponse(errorResponse);

}

// ============================================
// 課題5：カウンターアプリ（DOM操作）
// ============================================

// 注意: この部分はHTMLファイルと一緒に使います
// HTMLファイル (index.html) を別途作成してください

// 5-1. CounterState interface を定義
// ここにコードを書いてください
// interface CounterState {
//     count: number;
//     min: number;
//     max: number;
// }

// 5-2. 状態の初期化
// const state: CounterState = {
//     count: 0,
//     min: -10,
//     max: 100
// };

// 5-3. DOM要素の取得（型アサーションを使う）
// const countDisplay = document.getElementById("count") as HTMLElement;
// const incrementBtn = document.getElementById("incrementBtn") as HTMLButtonElement;
// const decrementBtn = document.getElementById("decrementBtn") as HTMLButtonElement;
// const resetBtn = document.getElementById("resetBtn") as HTMLButtonElement;

// 5-4. 表示更新関数
// ここにコードを書いてください
// function updateDisplay(): void {
//     // カウントを表示
//     // 正なら青、負なら赤、ゼロなら黒
// }

// 5-5. 各ボタンのイベントリスナー
// ここにコードを書いてください
// incrementBtn.addEventListener("click", () => { ... });
// decrementBtn.addEventListener("click", () => { ... });
// resetBtn.addEventListener("click", () => { ... });

// ============================================
// 課題6：localStorage ラッパー関数
// ============================================

// 6-1. データを保存する関数
// ヒント: JSON.stringify で文字列に変換
// ここにコードを書いてください
function save(key: string, value: any): void {
    // localStorage.setItem(key, JSON.stringify(value));
}

// 6-2. データを読み込む関数
// ヒント: JSON.parse で元に戻す
// ここにコードを書いてください
function load(key: string): any {
    // const item = localStorage.getItem(key);
    // if (item === null) return null;
    // return JSON.parse(item);
    return null;
}

// テスト（ブラウザで実行する場合）
// save("testCount", 42);
// const loaded = load<number>("testCount");
// console.log("loaded:", loaded);

// ============================================
// 課題7：複数の型パラメータ（発展）
// ============================================

// 7-1. ペアを作る関数
// ヒント: function pair<T, U>(first: T, second: U): [T, U]
// ここにコードを書いてください
function pair(first: any, second: any): any[] {
    return [first, second];
}

// 7-2. 使用例
console.log("\n=== 複数の型パラメータ ===");
console.log(pair("name", 42));
console.log(pair(true, [1, 2, 3]));

// ============================================
// 課題8：myMap 関数の実装
// ============================================

// 8-1. ジェネリクスを使った myMap 関数を実装しよう
// ヒント: function myMap<T, U>(arr: T[], fn: (item: T) => U): U[]
// ここにコードを書いてください
function myMap(arr: any[], fn: (item: any) => any): any[] {
    return [];
}

// テスト
console.log("\n=== myMap 関数 ===");
const nums = [1, 2, 3, 4, 5];
// 8-2. 数値を2倍にした配列を作成しよう
// ここにコードを書いてください

// 8-3. 数値を文字列に変換した配列を作成しよう
// ここにコードを書いてください

// ============================================
// 課題9：myFilter 関数の実装
// ============================================

// 9-1. ジェネリクスを使った myFilter 関数を実装しよう
// ヒント: function myFilter<T>(arr: T[], predicate: (item: T) => boolean): T[]
// ここにコードを書いてください
function myFilter(arr: any[], predicate: (item: any) => boolean): any[] {
    return [];
}

// テスト
console.log("\n=== myFilter 関数 ===");
// 9-2. 偶数だけの配列を作成しよう
// ここにコードを書いてください

// 9-3. 20歳以上のユーザーだけを抽出しよう（User interface を使う）
// ここにコードを書いてください

// ============================================
// 課題10：配列ユーティリティの総合活用（発展）
// ============================================

// 10-1. 配列を逆順にするジェネリクス関数を実装しよう
// ヒント: function reverse<T>(arr: T[]): T[]
// ここにコードを書いてください
function reverse(arr: any[]): any[] {
    return [];
}

// テスト
console.log("\n=== 配列ユーティリティの総合活用 ===");
const words = ["apple", "banana", "cherry", "date"];

// 10-2. reverse で逆順にした配列を表示しよう
// ここにコードを書いてください

// 10-3. first と last を使って先頭・末尾の要素を表示しよう
// ここにコードを書いてください

// 10-4. find で "b" から始まる文字列を探そう
// ここにコードを書いてください

console.log("\n=== 演習完了 ===");