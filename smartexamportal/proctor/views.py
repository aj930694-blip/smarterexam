from django.shortcuts import render, redirect

def login_view(request):

    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')

        if username and password:
            request.session['student'] = username
            return redirect('dashboard')

    return render(request, 'login.html')


def dashboard(request):

    student = request.session.get('student')

    if not student:
        return redirect('login')

    return render(
        request,
        'dashboard.html',
        {'student': student}
    )


def logout_view(request):
    request.session.flush()
    return redirect('login')


def exam(request):

    student = request.session.get('student')

    if not student:
        return redirect('login')

    return render(request, 'exam.html')