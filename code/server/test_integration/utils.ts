import db from "../src/db/db";

export const query_db = (query: string): Promise<any[]> => {
	return new Promise<any[]>((resolve, reject) => {
		db.all(query, [], (err, res) => {
			if (err) reject(err);
			else resolve(res);
		});
	});
};
