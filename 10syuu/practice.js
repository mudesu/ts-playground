"use strict";
// ============================================
// 課題1：配列演習（第4週）をTypeScript化
// ============================================
// Phase 1（第4週）で書いたJavaScriptのコードに型注釈を付けましょう
// 1-1. 食べ物リストに string[] 型を付ける
// ここにコードを書いてください
{
    const foods = ["ラーメン", "カレー", "寿司"]; // 型注釈を追加
    console.log("=== 好きな食べ物 ===");
    // 1-2. forEachで全ての食べ物を表示
    // ここにコードを書いてください
    foods.forEach((food) => {
        console.log(food);
    });
    // 1-3. 数値配列に number[] 型を付ける
    // ここにコードを書いてください
    const scores = [80, 75, 90, 85, 70]; // 型注釈を追加
    // 1-4. 合計・平均の計算に型を付ける
    // ヒント: for文またはforEachを使う
    let total = 0; // 型注釈を追加
    // ここにコードを書いてください（合計を計算）
    scores.forEach((score) => {
        total += score;
    });
    console.log("\n=== テストの点数 ===");
    console.log("点数:", scores);
    console.log("合計:", total);
    const average = total / scores.length; // 型注釈を追加して、正しい計算式に修正
    console.log("平均:", average);
    //
    // ============================================
    // 課題2：オブジェクト演習（第6週）をTypeScript化
    // ============================================
    // 2-1. ユーザー情報に型定義を追加
    // ヒント: { name: string; age: number; email: string } の型を使う
    // ここにコードを書いてください
    const user = {
        name: "太郎",
        age: 20,
        email: "taro@example.com"
    }; // 型注釈を追加
    console.log("\n=== ユーザー情報 ===");
    console.log("名前:", user.name);
    console.log("年齢:", user.age);
    console.log("メール:", user.email);
    // 2-2. オブジェクトの配列に型を付ける
    // ヒント: { name: string; age: number }[] の型を使う
    // ここにコードを書いてください
    const users = [
        { name: "太郎", age: 20 },
        { name: "花子", age: 22 },
        { name: "次郎", age: 19 }
    ]; // 型注釈を追加
    // 2-3. 条件抽出（20歳以上）に型を付ける
    console.log("\n=== 20歳以上のユーザー ===");
    users.forEach((user) => {
        if (user.age >= 20) {
            console.log(user.name);
        }
    });
    // ============================================
    // 課題4：プリミティブ型の変数宣言
    // ============================================
    // 4-1. 自分の情報を変数に入れてください（型注釈をつける）
    // ヒント: string, number, boolean を使います
    // ここにコードを書いてください
    const myName = "村瀬"; // 型注釈を追加
    const myAge = 16; // 型注釈を追加
    const isStudent = true; // 型注釈を追加
    console.log("\n=== 自己紹介 ===");
    console.log("名前:", myName);
    console.log("年齢:", myAge);
    console.log("学生:", isStudent);
    // ============================================
    // 課題5：オブジェクトの配列（発展）
    // ============================================
    // 5-1. { name: string; age: number }[] の型を持つ配列を作成
    // ヒント: 課題2とは別のデータで3人分作りましょう
    // ここにコードを書いてください
    const members = [
        { name: "あああ", age: 16 },
        { name: "いいい", age: 20 },
        { name: "ううう", age: 30 }
    ]; // 型注釈を追加して、3人分のデータを入れる
    console.log("\n=== メンバー一覧 ===");
    // 5-2. forEachで全員の名前と年齢を表示
    // ここにコードを書いてください
    members.forEach((member) => {
        console.log("名前：" + member.name + "　年齢：" + member.age);
    });
    // 5-3. 20歳以上のメンバーだけを表示
    console.log("\n=== 20歳以上のメンバー ===");
    // ここにコードを書いてください
    members.forEach((member) => {
        if (member.age >= 20) {
            console.log(member.name);
        }
    });
    // ============================================
    // 課題6：商品管理（発展）
    // ============================================
    // 6-1. 商品のオブジェクト配列を作成
    // ヒント: { name: string; price: number; stock: number }[] の型
    // ここにコードを書いてください
    const products = [
        { name: "banana", price: 100, stock: 10 },
        { name: "apple", price: 200, stock: 20 },
        { name: "melon", price: 1000, stock: 5 }
    ]; // 型注釈を追加して、3つの商品を入れる
    console.log("\n=== 商品一覧 ===");
    // 6-2. 全商品を表示
    // ここにコードを書いてください
    products.forEach((product) => {
        console.log("name:" + product.name + " price:" + product.price + " stock:" + product.stock);
    });
    // 6-3. 在庫の合計金額を計算（price × stock の合計）
    let totalValue = 0; // 型注釈を追加
    products.forEach((product) => {
        totalValue += (product.price * product.stock);
    });
    // ここにコードを書いてください
    console.log("在庫の合計金額:", totalValue, "円");
    // 6-4. 100円以上の商品だけを表示
    console.log("\n=== 100円以上の商品 ===");
    // ここにコードを書いてください
    products.forEach((product) => {
        if (product.price >= 100) {
            console.log(product.name);
        }
    });
    // ============================================
    // 課題7：型エラーの修正練習
    // ============================================
    // 以下のコードには型エラーがあります。修正してください。
    // 7-1. 配列の型エラー
    let numbers = [1, 2, 3];
    numbers.push(4); // この行を修正
    // 7-2. オブジェクトの型エラー
    const person = {
        name: "太郎",
        age: 20 // この行を修正
    };
    // 7-3. プロパティ不足のエラー
    const item = {
        name: "ノート",
        price: 100,
        stock: 10
        // 不足しているプロパティを追加
    };
    // ============================================
    // 課題8：空の配列に型注釈
    // ============================================
    // 8-1. number[] 型の空配列を宣言して要素を追加しよう
    // ヒント: 空の配列には必ず型注釈が必要
    // ここにコードを書いてください
    const emptyNumbers = []; // 型注釈を追加
    // 8-2. 1〜5 の数値を push で追加しよう
    // ここにコードを書いてください
    emptyNumbers.push(1, 2, 3, 4, 5);
    console.log("\n=== 空配列への追加 ===");
    console.log("numbers:", emptyNumbers);
    // 8-3. string 型でない値を push しようとするとどうなるか試してみよう（コメントを外す）
    // const names2: string[] = [];
    // names2.push(100);  // エラー！
    // ============================================
    // 課題9：配列メソッドの練習
    // ============================================
    // 9-1. 都市名の string[] 配列を作成しよう
    // ここにコードを書いてください
    const cities = ["tokyo", "oosaka", "saitama"]; // 3都市以上入れる
    // 9-2. forEach で全都市を表示
    console.log("\n=== 都市一覧 ===");
    // ここにコードを書いてください
    cities.forEach((citie) => {
        console.log(citie);
    });
    // 9-3. push で新しい都市を追加して表示
    // ここにコードを書いてください
    cities.push("hokkaido");
    console.log(cities[3]);
    // 9-4. pop で最後の都市を取り出して表示
    // ヒント: pop の戻り値は string | undefined
    // ここにコードを書いてください
    let last = cities.pop();
    console.log(last);
    // 10-2. User 型の変数を作成しよう
    // ここにコードを書いてください
    const me = {
        name: "村瀬",
        age: 16,
        email: "murase123456789"
    };
    // 10-3. User[] 型の配列を作成して 3 人分のデータを入れよう
    // ここにコードを書いてください
    const mems = [
        { name: "田中", age: 16, email: "tanaka123456789" },
        { name: "太郎", age: 20, email: "tarou123456789" },
        { name: "高橋", age: 30, email: "takahasi123456789" }
    ];
    console.log("\n=== 型エイリアス ===");
    // 10-4. forEach で全員の名前を表示しよう
    // ここにコードを書いてください
    mems.forEach((mem) => {
        console.log("name:" + mem.name + " age:" + mem.age + " email:" + mem.email);
    });
    console.log("\n=== 演習完了 ===");
}
