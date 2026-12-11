from flask import Flask, request, redirect, url_for, render_template, session, flash, jsonify
import sqlite3
import base64
from io import BytesIO
from PIL import Image, ImageDraw, ImageFont

app = Flask(__name__)
app.secret_key = 'your-secret-key-here'
app.config['MAX_CONTENT_LENGTH'] = 5 * 1024 * 1024  # 5MB max


def get_db():
    conn = sqlite3.connect('users.db')
    cur = conn.cursor()
    cur.execute('''
                CREATE TABLE IF NOT EXISTS users
                (
                    id
                    INTEGER
                    PRIMARY
                    KEY
                    AUTOINCREMENT,
                    username
                    TEXT
                    UNIQUE
                    NOT
                    NULL,
                    password
                    TEXT
                    NOT
                    NULL,
                    avatar
                    TEXT
                )
                ''')
    conn.commit()
    return conn


def generate_avatar(name):
    name_parts = name.split()
    if len(name_parts) >= 2:
        initials = name_parts[0][0].upper() + name_parts[1][0].upper()
    else:
        initials = name[:2].upper()

    colors = ['#4a6cf7', '#34a853', '#ea4335', '#fbbc04', '#9b59b6', '#1abc9c']
    bg_color = colors[hash(name) % len(colors)]

    img = Image.new('RGB', (120, 120), color=bg_color)
    draw = ImageDraw.Draw(img)

    try:
        font = ImageFont.truetype("arial.ttf", 48)
    except:
        font = ImageFont.load_default()

    bbox = draw.textbbox((0, 0), initials, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    x = (120 - text_width) // 2
    y = (120 - text_height) // 2 - 5

    draw.text((x, y), initials, fill='white', font=font)

    buffer = BytesIO()
    img.save(buffer, format='PNG')
    img_base64 = base64.b64encode(buffer.getvalue()).decode('utf-8')
    return f"data:image/png;base64,{img_base64}"


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']

        conn = get_db()
        cur = conn.cursor()

        cur.execute("SELECT * FROM users WHERE username = ?", (username,))
        if cur.fetchone():
            flash('❌ Имя уже занято!', 'error')
            return render_template('register.html')

        avatar = generate_avatar(username)

        cur.execute(
            "INSERT INTO users (username, password, avatar) VALUES (?, ?, ?)",
            (username, password, avatar)
        )
        conn.commit()
        conn.close()

        conn = sqlite3.connect('users.db')
        cur = conn.cursor()
        cur.execute("SELECT id FROM users WHERE username = ?", (username,))
        user = cur.fetchone()
        conn.close()

        session['user_id'] = user[0]
        session['username'] = username



        return redirect(url_for('profile'))

    return render_template('register.html')


@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']

        conn = get_db()
        cur = conn.cursor()
        cur.execute(
            "SELECT * FROM users WHERE username = ? AND password = ?",
            (username, password)
        )
        user = cur.fetchone()
        conn.close()

        if user:
            session['user_id'] = user[0]
            session['username'] = user[1]
            return redirect(url_for('profile'))
        else:
            flash('❌ Неверное имя или пароль!', 'error')
            return render_template('login.html')

    return render_template('login.html')


@app.route('/profile')
def profile():
    if 'user_id' not in session:
        flash('❌ Пожалуйста, войдите в систему', 'error')
        return redirect(url_for('login'))
    return render_template('profile.html')


@app.route('/tasks')
def tasks():
    if 'user_id' not in session:
        flash('❌ Пожалуйста, войдите в систему', 'error')
        return redirect(url_for('login'))
    return render_template('tasks.html')


@app.route('/topics')
def topics():
    if 'user_id' not in session:
        flash('❌ Пожалуйста, войдите в систему', 'error')
        return redirect(url_for('login'))
    return render_template('topics.html')


@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('index'))

@app.route('/update_avatar', methods=['POST'])
def update_avatar():
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Не авторизован'}), 401

    avatar_data = request.form.get('avatar')
    if not avatar_data:
        return jsonify({'success': False, 'message': 'Нет данных'}), 400

    try:
        conn = get_db()
        cur = conn.cursor()
        cur.execute(
            "UPDATE users SET avatar = ? WHERE id = ?",
            (avatar_data, session['user_id'])
        )
        conn.commit()
        conn.close()

        return jsonify({'success': True, 'message': 'Аватар обновлён'})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

@app.route('/get_avatar')
def get_avatar():
    if 'user_id' not in session:
        return jsonify({'success': False, 'message': 'Не авторизован'}), 401

    conn = get_db()
    cur = conn.cursor()
    cur.execute("SELECT avatar FROM users WHERE id = ?", (session['user_id'],))
    result = cur.fetchone()
    conn.close()

    if result and result[0]:
        return jsonify({'success': True, 'avatar': result[0]})
    else:
        # Если аватара нет, генерируем
        avatar = generate_avatar(session['username'])
        conn = get_db()
        cur = conn.cursor()
        cur.execute(
            "UPDATE users SET avatar = ? WHERE id = ?",
            (avatar, session['user_id'])
        )
        conn.commit()
        conn.close()
        return jsonify({'success': True, 'avatar': avatar})


if __name__ == '__main__':
    app.run(debug=True)