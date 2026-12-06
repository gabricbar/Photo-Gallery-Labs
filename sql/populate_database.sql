INSERT INTO Users
VALUES
	(1, 'Demo', 'User 1', '000000001', 'demo1@example.invalid', 'demo1', 'pbkdf2:sha256:150000$80277b7e6c4c9a41$3155d9b743d60e50635ddeb36809913358a828619983273f19b4d551593e9fdc', '/images/avatar.png'),
	(2, 'Demo', 'User 2', '000000002', 'demo2@example.invalid', 'demo2', 'pbkdf2:sha256:150000$23dc171d1fd7652c$d811b83d030251a0f3539edafe65f97346fc7864b9cb3336adb0a5fb9e1dfe61', '/images/avatar.png'),
	(3, 'Demo', 'User 3', '000000003', 'demo3@example.invalid', 'demo3', 'pbkdf2:sha256:150000$10457cde21786f13$352b936682108bca3e41590cf033671dae4e8d862b04293e6b8a1ceeebf66ce4', '/images/avatar.png');

INSERT INTO Photos
VALUES
	(1, 'Tortilla', 'A typical Spanish tortilla. With onion, of course.', '2012-04-23 18:25:43', '/images/placeholder-img.jpg', 'Public', 1),
	(2, 'Samoyed', 'A very fluffy dog', '2013-04-23 18:21:43', '/images/placeholder-img.jpg', 'Public', 2),
	(3, 'Coding in C#', 'A piece of very intricate code', '2020-04-23 18:20:43', '/images/placeholder-img.jpg', 'Public', 3),
	(4, 'The future society', 'This is what society would look like if PHP didn\'t exist', '2016-05-10 18:21:43', '/images/placeholder-img.jpg', 'Public', 1),
	(5, 'Comfy cat', 'A drawing of a cat about to sleep', '2016-04-23 18:21:43', '/images/placeholder-img.jpg', 'Public', 2),
	(6, 'Seville', 'The beautiful city of Seville, Spain', '2016-04-23 18:20:43', '/images/placeholder-img.jpg', 'Public', 3),
	(7, 'Mont Saint-Michel', 'An island located in Normandy, France', '2019-04-23 18:20:43', '/images/placeholder-img.jpg', 'Public', 2),
	(8, 'Night operations', 'A plane flying over Toronto at night', '2020-02-28 13:33:37', '/images/placeholder-img.jpg', 'Private', 1),
	(9, 'Abstract art', 'A very weird clipart', '2015-05-01 12:23:11', '/images/placeholder-img.jpg', 'Private', 2),
	(10, 'Knitting', 'Very relaxing', '2019-01-12 21:30:00', '/images/placeholder-img.jpg', 'Private', 3);

INSERT INTO BadWords (word)
VALUES
	('caca'), ('culo'), ('pedo'), ('pis');

INSERT INTO Tags
VALUES
	(1, 'photography'),
	(2, 'animals'),
	(3, 'cute'),
	(4, 'creative'),
	(5, 'cities'),
	(6, 'engineering'),
	(7, 'food'),
	(8, 'drawing'),
	(9, 'spain'),
	(10, 'flying'),
	(11, 'funny'),
	(12, 'futuristic'),
	(13, 'videogames');

INSERT INTO PhotosTags (photoId, tagId)
VALUES
	(1, 1), (1, 7), (1, 9),
	(2, 1), (2, 2), (2, 3),
	(3, 4), (3, 6), 
	(4, 1), (4, 6), (4, 12),
	(5, 2), (5, 3), (5, 8),
	(6, 1), (6, 5), (6, 9),
	(7, 1), (7, 5),
	(8, 10), (8, 6),
	(9, 4), (9, 8),
	(10, 1), (10, 4);

INSERT INTO Comments (text, date, userId, photoId)
VALUES
	('Delicious!', '2019-01-20 19:45:00', 2, 1),
	('It\'s better without onion, though...', '2019-01-21 20:01:12', 3, 1),
	('You\'re clueless', '2019-01-21 22:10:02', 2, 1),
	('Good boy!', '2015-08-20 19:50:00', 1, 2),
	('Looks hard...', '2020-02-28 13:37:00', 2, 3),
	('Ole!', '2019-12-20 14:55:34', 2, 6);

INSERT INTO Votes (value, userId, photoId)
VALUES
	(+1, 1, 1), (+1, 2, 1), (+1, 3, 1),
	(+1, 1, 2), (+1, 2, 2), (+1, 3, 2),
	(-1, 2, 3), (-1, 1, 3), 
	(+1, 2, 4),
	(+1, 2, 5), (+1, 3, 5),
	(+1, 1, 6),
	(+1, 1, 7), (-1, 3, 7),
	(+1, 1, 8),
	(+1, 2, 9),
	(+1, 3, 10);

INSERT INTO UsersFollows (followerId, followedId)
VALUES
	(2, 1), (3, 1), (1, 2), (1, 3);